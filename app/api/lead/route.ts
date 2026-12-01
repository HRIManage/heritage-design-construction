// Receives consultation requests from the site's forms and emails them to the team through Resend.
// Settings (Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY  required. An API key from resend.com/api-keys.
//   LEAD_TO         optional. Where leads go; comma-separate several addresses. Defaults to marketing@firewaterstorm.com.
//   LEAD_FROM       optional. The sender, on a domain verified in Resend, e.g. "Heritage Website <leads@yourdomain.com>".
//                   Until a domain is verified, Resend's test sender is used, which only delivers to the Resend account's own email.

const DEFAULT_TO = "marketing@firewaterstorm.com";
const DEFAULT_FROM = "Heritage Website <onboarding@resend.dev>";
const MAX_PHOTOS = 6;
const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

// Fields the forms send, in the order they appear in the email.
const FIELDS: [string, string][] = [
  ["name", "Name"],
  ["first", "First name"],
  ["last", "Last name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["city", "City"],
  ["zip", "Zip code"],
  ["type", "Project type"],
  ["time", "Best time to call"],
  ["where", "Where to meet"],
  ["message", "Message"],
];

const clean = (v: FormDataEntryValue | null, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "Could not read the form." }, { status: 400 });
  }

  // Hidden field real visitors never fill in; bots usually do. Pretend it worked.
  if (clean(form.get("company"))) return Response.json({ ok: true });

  const values = FIELDS.map(([key, label]) => [label, clean(form.get(key), key === "message" ? 5000 : 200)] as const).filter(([, v]) => v);
  const name = clean(form.get("name"), 200) || [clean(form.get("first"), 100), clean(form.get("last"), 100)].filter(Boolean).join(" ");
  const phone = clean(form.get("phone"), 40);
  const email = clean(form.get("email"), 200);
  const source = clean(form.get("source"), 300);

  if (!name || !phone) return Response.json({ ok: false, error: "Please add your name and phone number." }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Lead form: RESEND_API_KEY is not set, so this lead was not sent.");
    return Response.json({ ok: false, error: "The form isn't set up yet." }, { status: 503 });
  }

  const photos = form
    .getAll("photos")
    .filter((f): f is File => typeof f !== "string" && f.size > 0 && f.size <= MAX_PHOTO_BYTES && f.type.startsWith("image/"))
    .slice(0, MAX_PHOTOS);
  const attachments = await Promise.all(
    photos.map(async (f, i) => ({
      filename: f.name || `photo-${i + 1}.jpg`,
      content: Buffer.from(await f.arrayBuffer()).toString("base64"),
    })),
  );

  const type = clean(form.get("type"), 200);
  const subject = `New website lead: ${name}${type ? ` · ${type}` : ""}`;
  const rows = values.map(([l, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(l)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`).join("");
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">` +
    `<p style="margin:0 0 12px">New consultation request from the Heritage Design &amp; Construction website.</p>` +
    `<table style="border-collapse:collapse">${rows}</table>` +
    (attachments.length ? `<p style="margin:16px 0 0;color:#666">${attachments.length} photo${attachments.length > 1 ? "s" : ""} attached.</p>` : "") +
    (source ? `<p style="margin:16px 0 0;color:#999;font-size:13px">Sent from ${esc(source)}</p>` : "") +
    `</div>`;
  const text = values.map(([l, v]) => `${l}: ${v}`).join("\n") + (source ? `\n\nSent from ${source}` : "");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_FROM || DEFAULT_FROM,
      to: (process.env.LEAD_TO || DEFAULT_TO).split(",").map((s) => s.trim()).filter(Boolean),
      ...(email.includes("@") ? { reply_to: email } : {}),
      subject,
      html,
      text,
      ...(attachments.length ? { attachments } : {}),
    }),
  });

  if (!res.ok) {
    console.error("Lead form: Resend refused the email", res.status, await res.text().catch(() => ""));
    return Response.json({ ok: false, error: "Your request didn't go through." }, { status: 502 });
  }
  return Response.json({ ok: true });
}
