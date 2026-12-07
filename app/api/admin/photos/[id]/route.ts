import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getRole } from "@/lib/admin-auth";
import { PHOTO_TAGS, getPhotoStore, type PhotoPatch } from "@/lib/job-photos";

export const runtime = "nodejs";

const noStore = { "Cache-Control": "no-store" };
const fail = (error: string, status: number) =>
  NextResponse.json({ success: false, error }, { status, headers: noStore });

const patchSchema = z
  .object({
    status: z.enum(["pending", "approved", "rejected"]),
    pair_kind: z.enum(["slider", "pair"]),
    tag: z.enum(PHOTO_TAGS),
    title: z.string().trim().min(1).max(120),
    detail: z.string().trim().max(240),
    alt: z.string().trim().max(240),
    label: z.string().trim().min(1).max(120),
  })
  .partial()
  .strict();

const refreshSite = () => {
  revalidatePath("/");
  revalidatePath("/gallery");
  revalidatePath("/admin/photos");
};

/** Fields that describe the whole before/after pair rather than one picture. */
const GROUP_FIELDS = ["status", "pair_kind", "label"] as const;

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (getRole(request) !== "review") return fail("Only a reviewer can do that.", 403);
  const store = getPhotoStore();
  if (!store) return fail("Photo storage isn't set up yet.", 503);

  const parsed = patchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail("Those changes aren't valid.", 400);
  const changes = parsed.data;

  try {
    const { id } = await params;
    const row = await store.find(id);
    if (!row) return fail("Photo not found.", 404);

    const groupPatch: PhotoPatch = {};
    const rowPatch: PhotoPatch = {};
    for (const [key, value] of Object.entries(changes)) {
      const target = row.group_id && (GROUP_FIELDS as readonly string[]).includes(key) ? groupPatch : rowPatch;
      (target as Record<string, unknown>)[key] = value;
    }
    if (changes.status) {
      groupPatch.reviewed_at = rowPatch.reviewed_at = new Date().toISOString();
    }
    if (row.group_id && Object.keys(groupPatch).length) {
      // Publishing half a before/after pair would look broken, so the pair moves together.
      await store.updateGroup(row.group_id, groupPatch);
    } else if (Object.keys(groupPatch).length) {
      Object.assign(rowPatch, groupPatch);
    }
    if (Object.keys(rowPatch).length) await store.update(id, rowPatch);

    refreshSite();
    return NextResponse.json({ success: true }, { headers: noStore });
  } catch (err) {
    console.error("Photo update failed", err);
    return fail("Couldn't save that change.", 500);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (getRole(request) !== "review") return fail("Only a reviewer can do that.", 403);
  const store = getPhotoStore();
  if (!store) return fail("Photo storage isn't set up yet.", 503);

  try {
    const { id } = await params;
    const row = await store.find(id);
    if (!row) return fail("Photo not found.", 404);
    const rows = row.group_id ? await store.findGroup(row.group_id) : [row];

    await store.remove(rows.map((r) => r.id));
    await store.removeFiles(rows.map((r) => r.storage_path)).catch((e) => console.error("File cleanup failed", e));

    refreshSite();
    return NextResponse.json({ success: true, removed: rows.length }, { headers: noStore });
  } catch (err) {
    console.error("Photo delete failed", err);
    return fail("Couldn't delete that photo.", 500);
  }
}
