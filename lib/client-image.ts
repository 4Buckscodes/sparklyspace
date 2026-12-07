/**
 * Runs in the browser before upload. Shrinks a phone photo (often 4-12 MB) to
 * a good-quality JPEG of about 1 MB or less, with the camera's rotation
 * applied. Quality, then size, step down only until it fits, so photos that
 * are already small keep their quality. This keeps uploads quick on mobile
 * data and well inside Vercel's 4.5 MB request limit. The server then makes
 * the final, smaller WebP.
 */

/** Aim for 1 MB per picture. */
export const TARGET_BYTES = 1024 * 1024;
const START_EDGE = 1800;
const QUALITY_STEPS = [0.86, 0.8, 0.74, 0.68, 0.62];
const EDGE_STEPS = [1, 0.85, 0.7];

async function decode(file: File): Promise<{ source: CanvasImageSource; width: number; height: number; done: () => void }> {
  if (typeof createImageBitmap === "function") {
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      return { source: bmp, width: bmp.width, height: bmp.height, done: () => bmp.close() };
    } catch {
      /* fall through to <img> */
    }
  }
  const url = URL.createObjectURL(file);
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("decode"));
    img.src = url;
  });
  return { source: img, width: img.naturalWidth, height: img.naturalHeight, done: () => URL.revokeObjectURL(url) };
}

export interface PreparedImage {
  blob: Blob;
  originalBytes: number;
  previewUrl: string;
}

const toBlob = (canvas: HTMLCanvasElement, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));

export async function prepareImage(file: File): Promise<PreparedImage> {
  const { source, width, height, done } = await decode(file);
  try {
    const base = Math.min(1, START_EDGE / Math.max(width, height));
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.imageSmoothingQuality = "high";

    let blob: Blob | null = null;
    for (const edge of EDGE_STEPS) {
      canvas.width = Math.round(width * base * edge);
      canvas.height = Math.round(height * base * edge);
      ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
      for (const quality of QUALITY_STEPS) {
        blob = await toBlob(canvas, quality);
        if (blob && blob.size <= TARGET_BYTES) break;
      }
      if (blob && blob.size <= TARGET_BYTES) break;
    }
    if (!blob) throw new Error("encode");
    return { blob, originalBytes: file.size, previewUrl: URL.createObjectURL(blob) };
  } finally {
    done();
  }
}

export const formatBytes = (n: number) =>
  n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
