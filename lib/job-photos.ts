import { randomUUID } from "crypto";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { BeforeAfterPair, JobPhoto, LivePhotos } from "@/lib/images";

/**
 * Staff-uploaded job photos: types, storage and the public read path.
 *
 * Production uses Supabase (table `job_photos` + public bucket `job-photos`).
 * In local development, with no Supabase env vars, an in-memory store is used
 * so the whole upload -> review -> publish flow can be tried without setup.
 */

export * from "@/lib/job-photos-shared";
import type { PhotoRole, PhotoStatus, PairKind } from "@/lib/job-photos-shared";

export interface PhotoRow {
  id: string;
  group_id: string | null;
  role: PhotoRole;
  status: PhotoStatus;
  pair_kind: PairKind;
  tag: string;
  title: string;
  detail: string;
  alt: string;
  label: string | null;
  storage_path: string;
  width: number;
  height: number;
  bytes: number;
  original_bytes: number;
  uploaded_by: string;
  created_at: string;
  reviewed_at: string | null;
}

/** A row plus the URL its image is served from. */
export type PhotoView = PhotoRow & { url: string };

export type PhotoPatch = Partial<
  Pick<PhotoRow, "status" | "pair_kind" | "tag" | "title" | "detail" | "alt" | "label" | "reviewed_at">
>;

export interface PhotoStore {
  kind: "supabase" | "memory";
  list(status?: PhotoStatus): Promise<PhotoRow[]>;
  insert(rows: PhotoRow[]): Promise<void>;
  find(id: string): Promise<PhotoRow | null>;
  findGroup(groupId: string): Promise<PhotoRow[]>;
  update(id: string, patch: PhotoPatch): Promise<void>;
  updateGroup(groupId: string, patch: PhotoPatch): Promise<void>;
  remove(ids: string[]): Promise<void>;
  putFile(path: string, data: Buffer): Promise<void>;
  removeFiles(paths: string[]): Promise<void>;
  publicUrl(path: string): string;
}

const BUCKET = "job-photos";

/* ------------------------------ Supabase ------------------------------ */

function supabaseStore(): PhotoStore | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  // Writes need the service role key; the anon fallback in the shared helper is read-only here.
  if (!url || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
  const db = getSupabaseServerClient();
  if (!db) return null;

  const fail = (what: string, error: { message: string } | null) => {
    if (error) throw new Error(`${what}: ${error.message}`);
  };

  return {
    kind: "supabase",
    async list(status) {
      let q = db.from("job_photos").select("*").order("created_at", { ascending: false });
      if (status) q = q.eq("status", status);
      const { data, error } = await q;
      fail("list photos", error);
      return (data ?? []) as PhotoRow[];
    },
    async insert(rows) {
      const { error } = await db.from("job_photos").insert(rows);
      fail("insert photos", error);
    },
    async find(id) {
      const { data, error } = await db.from("job_photos").select("*").eq("id", id).maybeSingle();
      fail("find photo", error);
      return (data as PhotoRow | null) ?? null;
    },
    async findGroup(groupId) {
      const { data, error } = await db.from("job_photos").select("*").eq("group_id", groupId);
      fail("find group", error);
      return (data ?? []) as PhotoRow[];
    },
    async update(id, patch) {
      const { error } = await db.from("job_photos").update(patch).eq("id", id);
      fail("update photo", error);
    },
    async updateGroup(groupId, patch) {
      const { error } = await db.from("job_photos").update(patch).eq("group_id", groupId);
      fail("update group", error);
    },
    async remove(ids) {
      const { error } = await db.from("job_photos").delete().in("id", ids);
      fail("delete photos", error);
    },
    async putFile(path, data) {
      const { error } = await db.storage
        .from(BUCKET)
        .upload(path, data, { contentType: "image/webp", cacheControl: "31536000", upsert: false });
      fail("upload file", error);
    },
    async removeFiles(paths) {
      if (paths.length === 0) return;
      const { error } = await db.storage.from(BUCKET).remove(paths);
      fail("remove files", error);
    },
    publicUrl: (path) => `${url}/storage/v1/object/public/${BUCKET}/${path}`,
  };
}

/* --------------------------- Local dev memory --------------------------- */

interface MemoryState {
  rows: PhotoRow[];
  files: Map<string, Buffer>;
}
const g = globalThis as unknown as { __ssPhotoMemory?: MemoryState };

function memoryStore(): PhotoStore {
  const state: MemoryState = (g.__ssPhotoMemory ??= { rows: [], files: new Map() });
  const sorted = () => [...state.rows].sort((a, b) => b.created_at.localeCompare(a.created_at));
  return {
    kind: "memory",
    async list(status) {
      return sorted().filter((r) => !status || r.status === status);
    },
    async insert(rows) {
      state.rows.push(...rows);
    },
    async find(id) {
      return state.rows.find((r) => r.id === id) ?? null;
    },
    async findGroup(groupId) {
      return state.rows.filter((r) => r.group_id === groupId);
    },
    async update(id, patch) {
      state.rows = state.rows.map((r) => (r.id === id ? { ...r, ...patch } : r));
    },
    async updateGroup(groupId, patch) {
      state.rows = state.rows.map((r) => (r.group_id === groupId ? { ...r, ...patch } : r));
    },
    async remove(ids) {
      state.rows = state.rows.filter((r) => !ids.includes(r.id));
    },
    async putFile(path, data) {
      state.files.set(path, data);
    },
    async removeFiles(paths) {
      paths.forEach((p) => state.files.delete(p));
    },
    publicUrl: (path) => `/api/dev-photos/${path}`,
  };
}

export function getDevFile(path: string): Buffer | null {
  return g.__ssPhotoMemory?.files.get(path) ?? null;
}

/** Supabase when configured; memory only outside production; otherwise null. */
export function getPhotoStore(): PhotoStore | null {
  const real = supabaseStore();
  if (real) return real;
  if (process.env.NODE_ENV !== "production") return memoryStore();
  return null;
}

export const newPhotoId = () => randomUUID();
export const newStoragePath = () => `${new Date().toISOString().slice(0, 7)}/${randomUUID()}.webp`;

export const toView = (store: PhotoStore, row: PhotoRow): PhotoView => ({
  ...row,
  url: store.publicUrl(row.storage_path),
});

/* ---------------------------- Public site read ---------------------------- */

/**
 * Approved uploads, shaped for the existing homepage and gallery components.
 * Never throws: if the database is down or unconfigured the site simply shows
 * its built-in photos.
 */
export async function getApprovedPhotos(): Promise<LivePhotos> {
  const empty: LivePhotos = { photos: [], pairs: [] };
  try {
    const store = getPhotoStore();
    if (!store) return empty;
    const rows = await store.list("approved");

    const img = (r: PhotoRow) => ({
      src: store.publicUrl(r.storage_path),
      alt: r.alt || `${r.tag} cleaned by Sparkly Space`,
      width: r.width,
      height: r.height,
    });

    const photos: JobPhoto[] = rows
      .filter((r) => r.role === "single")
      .map((r) => ({ ...img(r), tag: r.tag, title: r.title, detail: r.detail }));

    const byGroup = new Map<string, PhotoRow[]>();
    rows
      .filter((r) => r.role !== "single" && r.group_id)
      .forEach((r) => byGroup.set(r.group_id!, [...(byGroup.get(r.group_id!) ?? []), r]));

    const pairs: BeforeAfterPair[] = [];
    byGroup.forEach((group) => {
      const before = group.find((r) => r.role === "before");
      const after = group.find((r) => r.role === "after");
      if (!before || !after) return;
      pairs.push({
        before: img(before),
        after: img(after),
        label: after.label || before.label || after.title,
        kind: after.pair_kind,
      });
    });

    return { photos, pairs };
  } catch (err) {
    console.error("Could not load approved photos", err);
    return empty;
  }
}
