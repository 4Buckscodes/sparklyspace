import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getRole } from "@/lib/admin-auth";
import { compressToWebp } from "@/lib/image-compress";
import {
  PHOTO_TAGS,
  getPhotoStore,
  newPhotoId,
  newStoragePath,
  toView,
  type PhotoRow,
} from "@/lib/job-photos";

export const runtime = "nodejs";
export const maxDuration = 30;

const noStore = { "Cache-Control": "no-store" };
// The browser shrinks each photo to about 1 MB before sending (see lib/client-image.ts).
// 2 MB per file is the hard cap. Vercel rejects request bodies over 4.5 MB, so the
// whole request stays inside that.
const MAX_FILE_BYTES = 2 * 1024 * 1024;
const MAX_BODY_BYTES = 4.2 * 1024 * 1024;

const fail = (error: string, status: number) =>
  NextResponse.json({ success: false, error }, { status, headers: noStore });

export async function GET(request: NextRequest) {
  const role = getRole(request);
  if (!role) return fail("Please sign in.", 401);
  const store = getPhotoStore();
  if (!store) return fail("Photo storage isn't set up yet.", 503);

  try {
    const rows = await store.list();
    // Staff see what they've sent and its status; only reviewers get the full history.
    const visible = role === "review" ? rows : rows.slice(0, 60);
    return NextResponse.json(
      { success: true, role, photos: visible.map((r) => toView(store, r)) },
      { headers: noStore },
    );
  } catch (err) {
    console.error(err);
    return fail("Couldn't load photos. Try again in a moment.", 500);
  }
}

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  const role = getRole(request);
  if (!role) return fail("Please sign in.", 401);
  const store = getPhotoStore();
  if (!store) return fail("Photo storage isn't set up yet.", 503);

  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BODY_BYTES) return fail("That upload is too large. Try fewer photos at once.", 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("Couldn't read the upload.", 400);
  }

  const kind = form.get("kind") === "pair" ? "pair" : "single";
  const tag = clean(form.get("tag"), 60);
  if (!(PHOTO_TAGS as readonly string[]).includes(tag)) return fail("Choose what type of job this was.", 400);
  const note = clean(form.get("note"), 240);
  const label = clean(form.get("label"), 120);

  const asFile = (v: FormDataEntryValue | null) => (v instanceof File && v.size > 0 ? v : null);
  const files =
    kind === "pair"
      ? [asFile(form.get("before")), asFile(form.get("after"))]
      : form.getAll("files").map(asFile);

  if (files.some((f) => !f) || files.length === 0) {
    return fail(kind === "pair" ? "Add both a before and an after photo." : "Choose a photo to upload.", 400);
  }
  if (kind === "pair" && !label) return fail("Say what was cleaned, e.g. “Oven, degreased”.", 400);
  if (files.some((f) => f!.size > MAX_FILE_BYTES)) return fail("A photo is too large to upload.", 413);
  if (files.some((f) => f!.type && !f!.type.startsWith("image/"))) return fail("Only photos can be uploaded.", 400);

  const originalSizes = clean(form.get("originalBytes"), 200)
    .split(",")
    .map((n) => Math.max(0, Number(n) || 0));

  const written: string[] = [];
  try {
    const groupId = kind === "pair" ? newPhotoId() : null;
    const rows: PhotoRow[] = [];

    for (let i = 0; i < files.length; i++) {
      const input = Buffer.from(await files[i]!.arrayBuffer());
      let out;
      try {
        out = await compressToWebp(input);
      } catch {
        return fail("One of the files isn't a photo we can read. Try a JPG or PNG.", 400);
      }
      const path = newStoragePath();
      await store.putFile(path, out.data);
      written.push(path);

      const role_ = kind === "pair" ? (i === 0 ? "before" : "after") : "single";
      const title = kind === "pair" ? label : note.slice(0, 80) || tag;
      rows.push({
        id: newPhotoId(),
        group_id: groupId,
        role: role_,
        status: "pending",
        pair_kind: "pair",
        tag,
        title,
        detail: kind === "pair" ? "" : note,
        alt: kind === "pair" ? `${label}, ${role_}` : note || `${tag} job photo`,
        label: kind === "pair" ? label : null,
        storage_path: path,
        width: out.width,
        height: out.height,
        bytes: out.data.length,
        original_bytes: originalSizes[i] || input.length,
        uploaded_by: role,
        created_at: new Date().toISOString(),
        reviewed_at: null,
      });
    }

    await store.insert(rows);
    revalidatePath("/admin/photos");
    return NextResponse.json(
      { success: true, photos: rows.map((r) => toView(store, r)) },
      { status: 201, headers: noStore },
    );
  } catch (err) {
    console.error("Photo upload failed", err);
    // Don't leave orphaned files behind if the database write didn't happen.
    await store.removeFiles(written).catch(() => undefined);
    return fail("Upload failed. Please try again.", 500);
  }
}
