"use client";

import { useId, useState } from "react";
import { Icon } from "./icons";

type Status = "idle" | "loading" | "success" | "error";

const topics = ["General question", "Product suggestion", "Correction", "Partnership or collaboration", "Press"];

export function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("loading");
    setMessage("");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          topic: data.get("topic"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });
      const result = (await response.json()) as {
        ok: boolean;
        error?: string;
        errors?: { field: string; message: string }[];
      };
      if (!response.ok || !result.ok) {
        if (result.errors) {
          setErrors(Object.fromEntries(result.errors.map((e) => [e.field, e.message])));
        }
        throw new Error(result.error || "Please check the highlighted fields.");
      }
      setStatus("success");
      setMessage("Thanks for getting in touch. We usually reply within a few business days.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <span className="form-success-icon">
          <Icon name="check" size={22} />
        </span>
        <h3>Message received</h3>
        <p>{message}</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="field-row">
        <div className="field">
          <label htmlFor={`${id}-name`}>Name</label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" required aria-invalid={Boolean(errors.name)} />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor={`${id}-email`}>Email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor={`${id}-topic`}>Topic</label>
        <select id={`${id}-topic`} name="topic" defaultValue={topics[0]}>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${id}-message`}>Message</label>
        <textarea id={`${id}-message`} name="message" rows={6} required aria-invalid={Boolean(errors.message)} />
        {errors.message && <p className="field-error">{errors.message}</p>}
      </div>
      <div className="hp-field" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" name="website" />
        </label>
      </div>
      <div className="contact-form-footer">
        <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : "Send message"}
          <Icon name="arrow-right" size={16} />
        </button>
        <p role="status" aria-live="polite" className={`form-status form-status-${status}`}>
          {status === "error" ? message : ""}
        </p>
      </div>
      <p className="fineprint">
        By sending a message you agree to our <a href="/privacy-policy">privacy policy</a>. We use your details only to
        answer your enquiry.
      </p>
    </form>
  );
}
