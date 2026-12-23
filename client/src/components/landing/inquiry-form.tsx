import { useId, useState, type FormEvent } from "react";
import { Link } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import type { LandingContent } from "@/lib/landing-content";
import type { Language } from "@/lib/translations";
import { SITE } from "@/lib/site";
import type { InquiryInput } from "@shared/schema";

type Kind = InquiryInput["kind"];
type Field = { name: string; label: string; type?: string; required?: boolean; multiline?: boolean; autoComplete?: string };

function fieldsFor(kind: Kind, f: LandingContent["form"]): Field[] {
  const name: Field = { name: "name", label: f.name, required: true, autoComplete: "name" };
  const email: Field = { name: "email", label: f.email, type: "email", required: true, autoComplete: "email" };
  if (kind === "owner") {
    return [
      name,
      email,
      { name: "phone", label: f.phone, type: "tel", autoComplete: "tel" },
      { name: "location", label: f.ownerSpace, required: true },
      { name: "message", label: f.ownerMessage, multiline: true },
    ];
  }
  if (kind === "seeker") {
    return [
      { name: "message", label: f.plan, required: true, multiline: true },
      { name: "timing", label: f.when, required: true },
      { name: "location", label: f.where },
      name,
      email,
    ];
  }
  return [name, email];
}

export default function InquiryForm({ kind, form: f, language }: { kind: Kind; form: LandingContent["form"]; language: Language }) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const submitLabel = { owner: f.sendOwner, seeker: f.sendSeeker, invite: f.sendInvite }[kind];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setState("sending");
    try {
      await apiRequest("POST", "/api/inquiries", { ...values, kind, language });
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return <p className="oh-form-done" role="status">{f.done}</p>;
  }

  return (
    <form className="oh-form" onSubmit={submit}>
      {fieldsFor(kind, f).map(field => {
        const props = {
          id: `${id}-${field.name}`,
          name: field.name,
          required: field.required,
          maxLength: field.multiline ? 2000 : 200,
          autoComplete: field.autoComplete ?? "off",
          placeholder: " ",
        };
        return (
          <div className="oh-field" key={field.name}>
            {field.multiline ? <textarea rows={2} {...props} /> : <input type={field.type ?? "text"} {...props} />}
            <label htmlFor={props.id}>{field.label}</label>
          </div>
        );
      })}
      {/* Hidden from people; bots tend to fill it in. */}
      <div className="oh-trap" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="oh-strip is-black" disabled={state === "sending"}>
        <span>{state === "sending" ? f.sending : submitLabel}</span>
        <span aria-hidden="true">→</span>
      </button>
      {state === "error" && (
        <p className="oh-form-error" role="alert">
          {f.error} <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      )}
      <p className="oh-note">
        {f.privacy} <Link href="/datenschutz">{f.privacyLink}</Link>
      </p>
    </form>
  );
}
