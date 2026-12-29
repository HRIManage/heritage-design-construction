"use client";

import Link from "next/link";
import { useState } from "react";
import { CITIES, SITE } from "@/lib/site";
import { sendLead } from "@/lib/send-lead";

const TYPES = [
  "Custom kitchen remodel",
  "10-Day Kitchen Program",
  "Cabinet refacing",
  "Bathroom remodel",
  "Fast Bath",
  "Whole-home remodel",
  "Commercial / tenant improvement",
  "Design services",
  "Not sure yet",
];

// Consultation request. Sent to /api/lead, which emails it to the team (see app/api/lead/route.ts).
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  if (state === "sent")
    return (
      <div className="form-done" role="status">
        <h3 style={{ fontSize: 28, marginBottom: 10 }}>Thank you.</h3>
        <p style={{ whiteSpace: "normal" }}>
          Your request is on its way to our team. We&apos;ll call you within <span className="tbd">[one business day]</span> to set up your consultation.
        </p>
      </div>
    );
  return (
    <form
      className="form"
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
      {/* Left empty by people, filled in by spam bots. */}
      <div className="hp" aria-hidden="true"><input name="company" tabIndex={-1} autoComplete="off" /></div>
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" /></label>
      <label>
        City
        <select name="city" defaultValue="">
          <option value="" disabled>Choose your city</option>
          {CITIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
          <option>Other</option>
        </select>
      </label>
      <label className="full">
        Project type
        <select name="type" defaultValue="">
          <option value="" disabled>What are you planning?</option>
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Best time to call
        <select name="time" defaultValue="Any time">
          <option>Any time</option>
          <option>Morning</option>
          <option>Midday</option>
          <option>Afternoon</option>
          <option>Evening</option>
        </select>
      </label>
      <label>
        Photos of your space <span className="opt-l">(optional)</span>
        <input name="photos" type="file" accept="image/*" multiple />
      </label>
      <label className="full">Tell us about your project<textarea name="message" /></label>
      <label className="full">
        Where would you like to meet?
        <select name="where" defaultValue="Showroom">
          <option>Showroom</option>
          <option>In my home</option>
          <option>Either</option>
        </select>
      </label>
      <div className="full btns" style={{ alignItems: "center" }}>
        <button className="btn btn-ink btn-xl" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Request my consultation →"}
        </button>
        <span className="note">We reply within <span className="tbd">[one business day]</span>. Prefer to talk? Call <a href={SITE.tel}>{SITE.phone}</a>. See how we handle your details in our <Link href="/privacy">privacy policy</Link>.</span>
      </div>
      {state === "error" && (
        <p className="full form-err" role="alert">
          {error ? `${error} ` : "Sorry, your request didn't go through. "}Please try again, or call us at <a href={SITE.tel}>{SITE.phone}</a>.
        </p>
      )}
    </form>
  );
}
