import sharp from "sharp";

/**
 * Server-side image compressor for staff uploads.
 *
 * Phone photos are 3-10 MB. This turns each one into a WebP no wider than
 * 1600px, which looks the same on a phone or laptop screen at a fraction of
 * the size. Quality steps down only as far as needed to hit the size target,
 * so small/simple photos keep high quality.
 *
 * Re-encoding also strips EXIF, including GPS location, which matters for
 * photos taken inside customers' homes.
 */

export const MAX_EDGE = 1600;
/** Soft size target per photo. Existing site photos are 50-400 KB. */
export const TARGET_BYTES = 240 * 1024;
const QUALITY_STEPS = [84, 78, 72, 66];

export interface CompressedImage {
  data: Buffer;
  width: number;
  height: number;
  quality: number;
}

export async function compressToWebp(input: Buffer): Promise<CompressedImage> {
  // rotate() applies the EXIF orientation, then the tag is dropped on re-encode.
  const base = sharp(input, { failOn: "error" })
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true });

  let best: CompressedImage | null = null;
  for (const quality of QUALITY_STEPS) {
    const { data, info } = await base
      .clone()
      .webp({ quality, effort: 5, smartSubsample: true })
      .toBuffer({ resolveWithObject: true });
    best = { data, width: info.width, height: info.height, quality };
    if (data.length <= TARGET_BYTES) break;
  }
  return best!;
}
