"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { sendLead } from "@/lib/send-lead";

// Short consultation request for the program pages. Sent to /api/lead like ContactForm.
export default function QuickConsultForm({ program }: { program: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  if (state === "sent")
    return (
      <div className="qf-done" role="status">
        <h3>Thank you.</h3>
        <p>Your request is on its way to our team. We&apos;ll call you to set a time that suits you.</p>
      </div>
    );
  return (
    <form
      className="qf"
      onSubmit={async (e) => {
        e.preventDefault();
        setState("sending");
        const r = await sendLead(e.currentTarget);
        if (r.ok) setState("sent");
        else {
          setError(r.error ?? "");
          setState("error");
        }
      }}
    >
      <div className="hp" aria-hidden="true"><input name="company" tabIndex={-1} autoComplete="off" /></div>
      <input type="hidden" name="type" value={program} />
      <label>First name<input name="first" autoComplete="given-name" required /></label>
      <label>Last name<input name="last" autoComplete="family-name" required /></label>
      <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
      <label>Zip code<input name="zip" inputMode="numeric" autoComplete="postal-code" /></label>
      <label className="full">Email<input name="email" type="email" autoComplete="email" /></label>
      <button className="btn btn-ink full" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Book my free consultation"}
      </button>
      {state === "error" && (
        <p className="full form-err" role="alert">
          {error ? `${error} ` : "Sorry, your request didn't go through. "}Please try again, or call <a href={SITE.tel}>{SITE.phone}</a>.
        </p>
      )}
      <p className="qf-fine full">We will call to set a time that suits you. By submitting you agree we may contact you about your project. <Link href="/privacy">Privacy policy</Link>.</p>
    </form>
  );
}
