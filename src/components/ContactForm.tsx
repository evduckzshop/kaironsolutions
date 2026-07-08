"use client";

import { useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "sending" | "success" | "error";

const inputCls =
  "w-full rounded-xl border border-sage-300 bg-cream px-4 py-3 text-ink placeholder:text-sage-500 focus:border-brand";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const startedAt = useRef<number>(Date.now());

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setError(json.error ?? "Something went wrong. Try again?");
        return;
      }
      setStatus("success");
      track("form_submit", { form: "contact" });
      form.reset();
    } catch {
      setStatus("error");
      setError("Couldn't reach the server. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl bg-sage-200 p-8 text-center"
      >
        <p className="font-display text-2xl font-semibold text-ink">
          Got it — thanks!
        </p>
        <p className="mt-2 text-sage-700">
          We'll get back to you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink">
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className={inputCls}
          placeholder="Alex Rivera"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={inputCls}
          placeholder="alex@yourbusiness.com"
        />
      </div>

      <div>
        <label htmlFor="business" className="mb-1.5 block text-sm font-semibold text-ink">
          Business name <span className="font-normal text-sage-600">(optional)</span>
        </label>
        <input
          id="business"
          name="business"
          type="text"
          autoComplete="organization"
          className={inputCls}
          placeholder="Rivera Vintage Co."
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
          What's eating your time?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={inputCls}
          placeholder="e.g. I spend two hours every night entering inventory by hand…"
        />
      </div>

      {/* Honeypot — hidden from real users, tempting to bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl bg-[#fcebeb] px-4 py-3 text-sm font-medium text-[#791f1f]">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
