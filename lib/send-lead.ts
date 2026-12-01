// Sends a consultation form to /api/lead. Photos are shrunk in the browser first (longest side 1600px, JPEG),
// which keeps uploads small and well under the hosting limit for a single request.
const MAX_SIDE = 1600;
const MAX_PHOTOS = 6;

async function shrink(file: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    return blob ?? file;
  } catch {
    return file; // a format the browser can't draw (e.g. HEIC on some browsers): send as is
  }
}

export async function sendLead(form: HTMLFormElement): Promise<{ ok: boolean; error?: string }> {
  const data = new FormData(form);
  const files = data.getAll("photos").filter((f): f is File => typeof f !== "string" && f.size > 0);
  data.delete("photos");
  for (const f of files.slice(0, MAX_PHOTOS)) {
    const b = await shrink(f);
    data.append("photos", b, f.name.replace(/\.[^.]+$/, "") + (b.type === "image/jpeg" ? ".jpg" : ""));
  }
  data.set("source", location.href);
  try {
    const res = await fetch("/api/lead", { method: "POST", body: data });
    const json = await res.json().catch(() => ({}));
    return res.ok && json.ok ? { ok: true } : { ok: false, error: json.error };
  } catch {
    return { ok: false };
  }
}
