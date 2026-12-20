"use client";

import { useId, useState } from "react";
import { Icon } from "./icons";

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) throw new Error(data.error || "Signup failed.");
      setStatus("success");
      setMessage("You're subscribed. Look out for our next guide.");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form className={`newsletter-form ${compact ? "newsletter-form-compact" : ""}`} onSubmit={onSubmit} noValidate>
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div className="newsletter-row">
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          aria-describedby={`${id}-status`}
        />
        <button type="submit" className="btn btn-primary" disabled={status === "loading" || status === "success"}>
          {status === "loading" ? "Subscribing…" : status === "success" ? "Subscribed" : "Subscribe"}
          {status === "success" ? <Icon name="check" size={16} /> : <Icon name="arrow-right" size={16} />}
        </button>
      </div>
      {/* Honeypot field for bots */}
      <div className="hp-field" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            name="website"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </label>
      </div>
      <p id={`${id}-status`} role="status" aria-live="polite" className={`form-status form-status-${status}`}>
        {message}
      </p>
      {!compact && (
        <p className="newsletter-fineprint">
          One useful email at a time. No spam, unsubscribe whenever you like. See our{" "}
          <a href="/privacy-policy">privacy policy</a>.
        </p>
      )}
    </form>
  );
}
