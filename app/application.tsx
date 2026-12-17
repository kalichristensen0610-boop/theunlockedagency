"use client";
import { useState, useEffect, useRef } from "react";
import { groups, options, validate } from "./fields";
import { brand, program, managed, blue } from "./brand";
export type Interest = "ownership" | "managed" | "blueprint" | "crm" | "login";
export function Application({
  mode,
  close,
}: {
  mode: Interest;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    heading = useRef<HTMLHeadingElement>(null),
    id = useRef("");
  const [step, go] = useState(0),
    [data, set] = useState<Record<string, string>>({}),
    [busy, wait] = useState(false),
    [error, warn] = useState("");
  useEffect(() => {
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);
  useEffect(() => {
    heading.current?.focus();
  }, [step]);
  const name = {
    ownership: program.name,
    managed: managed.name,
    blueprint: blue.name,
    crm: brand.crm,
    login: "Member Login",
  }[mode];
  const full = mode === "ownership" || mode === "managed";
  const stages = full ? groups : [groups[0].slice(0, 3)];
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    warn("");
    for (const k of stages[step])
      if (!validate(k, data[k] || "")) {
        warn("Please check " + k.toLowerCase() + ".");
        return;
      }
    if (step < stages.length - 1) {
      go(step + 1);
      return;
    }
    wait(true);
    try {
      id.current ||= crypto.randomUUID();
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: id.current,
          interest: mode,
          answers: { "Current website": "", ...data },
          consent: true,
        }),
      });
      if (!res.ok || !((await res.json()) as { saved: boolean }).saved)
        throw Error();
      go(stages.length);
    } catch {
      warn("We couldn’t confirm receipt. Check your connection and try again.");
    } finally {
      wait(false);
    }
  }
  return (
    <dialog ref={dialog} onCancel={close} aria-labelledby="dialogTitle">
      <button className="close" aria-label="Close dialog" onClick={close}>
        ×
      </button>
      <div className="tag">{name}</div>
      <h3 id="dialogTitle" tabIndex={-1} ref={heading}>
        {mode === "login"
          ? "Member access"
          : step === stages.length
            ? "Request received."
            : !full
              ? "Request access"
              : [
                  "Let’s start with you.",
                  "Tell us about your business.",
                  "What would you like to change?",
                ][step]}
      </h3>
      {mode === "login" ? (
        <>
          <p>
            Member sign-in isn’t available here yet. You can explore a sample
            lesson without an account.
          </p>
          <a href="#blueprint" className="cta" onClick={close}>
            Preview {blue.name.replace(/^The /,"the ")}
          </a>
        </>
      ) : step === stages.length ? (
        <>
          <p>
            Your details are saved for review. No payment or subscription has
            been started.
          </p>
          {mode === "ownership" && program.checkout && (
            <a href={program.checkout} className="cta">
              View program checkout
            </a>
          )}
          {brand.links.calendar && full && (
            <a className="cta" href={brand.links.calendar}>
              Schedule a call
            </a>
          )}
        </>
      ) : (
        <form onSubmit={submit} key={step}>
          {full ? (
            <small>
              Step {step + 1} of {stages.length}
            </small>
          ) : (
            <p>
              Leave your details for availability and pricing. This is an
              inquiry only.
            </p>
          )}
          {stages[step].map((k) => {
            const props = {
              name: k,
              required: k !== "Current website",
              value: data[k] || "",
              onChange: (
                e: React.ChangeEvent<
                  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
                >,
              ) => set({ ...data, [k]: e.target.value }),
            };
            return (
              <label key={k}>
                {k}
                {k === "Current website" ? " (optional)" : ""}
                {options[k] ? (
                  <select {...props}>
                    <option value="">Choose one</option>
                    {options[k].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : [
                    "Current marketing situation",
                    "Primary objectives",
                  ].includes(k) ? (
                  <textarea {...props} maxLength={800} />
                ) : (
                  <input
                    {...props}
                    maxLength={180}
                    type={
                      k === "Email" ? "email" : k === "Phone" ? "tel" : "text"
                    }
                    autoComplete={
                      (
                        {
                          Name: "name",
                          Email: "email",
                          Phone: "tel",
                          "Business name": "organization",
                        } as Record<string, string>
                      )[k]
                    }
                  />
                )}
              </label>
            );
          })}
          {step === stages.length - 1 && (
            <label className="check">
              <input type="checkbox" required />I agree that {brand.name} may
              store my details and contact me by email{full ? " or phone" : ""}{" "}
              about this request. No marketing texts or mailing list signup.
            </label>
          )}
          {brand.links.privacy && (
            <a href={brand.links.privacy}>Privacy policy</a>
          )}
          <div role="alert">{error}</div>
          <div className="actions">
            {step > 0 && (
              <button
                disabled={busy}
                type="button"
                onClick={() => {
                  go(step - 1);
                  warn("");
                }}
              >
                Back
              </button>
            )}
            <button className="cta" disabled={busy}>
              {busy
                ? "Saving…"
                : step < stages.length - 1
                  ? "Continue"
                  : mode === "ownership"
                    ? "Submit Application"
                    : "Send Inquiry"}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
