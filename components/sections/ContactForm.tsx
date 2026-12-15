"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * No server, no tracking: the form composes a ready-to-send email in the
 * visitor's own mail app, so nothing is stored anywhere.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Add your name so I know who's writing.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter an email address I can reply to.";
    if (message.length < 10) next.message = "Add a sentence or two about what you have in mind.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const subject = `${topic} — from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "mt-2 w-full rounded-xl border border-line bg-ink px-4 py-3 text-text outline-none transition-colors placeholder:text-faint focus:border-amber aria-[invalid=true]:border-rose";

  return (
    <form onSubmit={submit} noValidate className="space-y-5" aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm text-muted">
          Your name
          <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="err-name" />
          <span id="err-name" className="mt-1.5 block text-sm text-rose">
            {errors.name}
          </span>
        </label>
        <label className="block text-sm text-muted">
          Your email
          <input
            name="email"
            type="email"
            autoComplete="email"
            className={field}
            aria-invalid={!!errors.email}
            aria-describedby="err-email"
          />
          <span id="err-email" className="mt-1.5 block text-sm text-rose">
            {errors.email}
          </span>
        </label>
      </div>

      <fieldset>
        <legend className="text-sm text-muted">What’s it about?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {["A full-time role", "A contract project", "Something else"].map((t, i) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="topic" value={t} defaultChecked={i === 0} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors peer-checked:border-amber peer-checked:bg-amber peer-checked:text-amber-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-amber">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block text-sm text-muted">
        Message
        <textarea
          name="message"
          rows={5}
          className={`${field} resize-y`}
          aria-invalid={!!errors.message}
          aria-describedby="err-message"
        />
        <span id="err-message" className="mt-1.5 block text-sm text-rose">
          {errors.message}
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 font-medium text-amber-ink transition-[filter,transform] hover:brightness-110 active:scale-[0.97]"
        >
          <Send className="size-4" aria-hidden />
          Open in my email app
        </button>
        <p id="form-note" className="text-sm text-faint" role="status">
          {sent ? "Your email app should be open with the message ready to send." : "Opens your email app with the message filled in."}
        </p>
      </div>
    </form>
  );
}
