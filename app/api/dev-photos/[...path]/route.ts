import { NextResponse } from "next/server";
import { getDevFile, getPhotoStore } from "@/lib/job-photos";

/** Serves photos from the in-memory dev store. Does nothing in production. */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  if (getPhotoStore()?.kind !== "memory") return new NextResponse("Not found", { status: 404 });
  const file = getDevFile((await params).path.join("/"));
  if (!file) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(new Uint8Array(file), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "no-store" },
  });
}
