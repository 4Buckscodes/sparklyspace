import { readFile } from "node:fs/promises";
import path from "node:path";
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

/**
 * Brand watermark. To rebrand, replace assets/watermark.png (a transparent
 * PNG of the logo); every new upload picks it up. Photos already uploaded keep
 * the mark they were saved with.
 */
const WATERMARK_FILE = path.join(process.cwd(), "assets", "watermark.png");
const WATERMARK_WIDTH_RATIO = 0.17; // of photo width
const WATERMARK_MIN_PX = 72;
const WATERMARK_OPACITY = 0.9;
const WATERMARK_MARGIN_RATIO = 0.03;

let logoCache: Promise<Buffer | null> | null = null;

function loadLogo(): Promise<Buffer | null> {
  logoCache ??= readFile(WATERMARK_FILE)
    // Trim the empty transparent border so the mark sits tight in the corner.
    .then((buf) => sharp(buf).trim().png().toBuffer())
    .catch((err) => {
      console.error("watermark: could not load assets/watermark.png", err);
      return null;
    });
  return logoCache;
}

/** Logo (with a soft shadow so it reads on light and dark photos) for a given photo width. */
async function buildWatermark(photoWidth: number): Promise<{ input: Buffer; width: number; height: number } | null> {
  const logo = await loadLogo();
  if (!logo) return null;
  const targetWidth = Math.max(WATERMARK_MIN_PX, Math.round(photoWidth * WATERMARK_WIDTH_RATIO));
  const pad = Math.max(4, Math.round(targetWidth * 0.08));

  const mark = await sharp(logo)
    .resize({ width: targetWidth })
    .ensureAlpha()
    .linear([1, 1, 1, WATERMARK_OPACITY], [0, 0, 0, 0])
    .png()
    .toBuffer();
  const meta = await sharp(mark).metadata();
  const w = meta.width ?? targetWidth;
  const h = meta.height ?? targetWidth;

  const shadow = await sharp(mark)
    .modulate({ brightness: 0 })
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .blur(Math.max(1, pad / 2))
    .linear([1, 1, 1, 0.55], [0, 0, 0, 0])
    .png()
    .toBuffer();

  const input = await sharp({
    create: { width: w + pad * 2, height: h + pad * 2, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([
      { input: shadow, left: 0, top: Math.round(pad * 0.4) },
      { input: mark, left: pad, top: pad },
    ])
    .png()
    .toBuffer();
  return { input, width: w + pad * 2, height: h + pad * 2 };
}

export async function compressToWebp(input: Buffer, opts: { watermark?: boolean } = {}): Promise<CompressedImage> {
  const withMark = opts.watermark !== false;
  // rotate() applies the EXIF orientation, then the tag is dropped on re-encode.
  const resized = await sharp(input, { failOn: "error" })
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });

  let pipeline = sharp(resized.data);
  const mark = withMark ? await buildWatermark(resized.info.width) : null;
  if (mark) {
    const margin = Math.round(resized.info.width * WATERMARK_MARGIN_RATIO);
    pipeline = pipeline.composite([
      {
        input: mark.input,
        left: Math.max(0, resized.info.width - mark.width - margin),
        top: Math.max(0, resized.info.height - mark.height - margin),
      },
    ]);
  }
  const base = sharp(await pipeline.png().toBuffer());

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
