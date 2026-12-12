/* ------------------------------------------------------------- compression */

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

function replaceExt(name, ext) {
  const base = String(name || "image").replace(/\.[^.]+$/, "");
  return `${base}.${ext}`;
}

/**
 * Client-side photo compression (bitmap -> canvas -> WebP, PNG fallback).
 * Never upscale or replace a file with a larger result. GIF/SVG are left
 * intact to preserve animations/vector content, as are videos and documents.
 * Unsupported/undecodable photos retain the original-file fallback, except
 * mandatory watermarks: those fail instead of uploading an unwatermarked file.
 */
export async function compressImage(file, { maxSize = 1600, quality = 0.8, watermark } = {}) {
  if (
    typeof window === "undefined" ||
    !file ||
    !/^image\/(jpeg|png|webp|avif|bmp|x-ms-bmp|heic|heif)$/i.test(file.type || "")
  ) {
    if (watermark) throw new Error("این عکس قابل پردازش نیست. لطفاً عکس با قالب پشتیبانی‌شده انتخاب کنید.");
    return file;
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const { width, height } = bitmap;
    const scale = Math.min(1, maxSize / Math.max(width, height));
    const w = Math.max(1, Math.round(width * scale));
    const h = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      if (watermark) throw new Error("Canvas context unavailable");
      return file;
    }
    ctx.drawImage(bitmap, 0, 0, w, h);

    if (watermark) {
      if (!(watermark.width > 0 && watermark.height > 0)) {
        throw new Error("Invalid watermark dimensions");
      }
      const padding = Math.min(w, h) * 0.02;
      const maxWmW = w * 0.22;
      const wmScale = Math.min(1, maxWmW / watermark.width);
      const wmW = watermark.width * wmScale;
      const wmH = watermark.height * wmScale;
      ctx.drawImage(watermark, w - wmW - padding, h - wmH - padding, wmW, wmH);
    }

    let blob = await canvasToBlob(canvas, "image/webp", quality);
    let ext = "webp";
    if (!blob) {
      blob = await canvasToBlob(canvas, "image/png");
      ext = "png";
    }
    if (!blob || (!watermark && blob.size >= file.size)) {
      return file;
    }

    return new File([blob], replaceExt(file.name, ext), {
      type: blob.type,
      lastModified: file.lastModified || Date.now(),
    });
  } catch (err) {
    if (watermark) throw err;
    return file;
  } finally {
    bitmap?.close?.();
  }
}
