"use client";
import { useEffect, useRef, useState } from "react";
import { validate } from "./fields";
import { brand } from "./brand";
export function Callback({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useRef("");
  const [state, setState] = useState(""),
    [error, warn] = useState("");
  useEffect(() => {
    const node = ref.current!;
    node.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      node.close();
      document.body.style.overflow = "";
    };
  }, []);
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "saving") return;
    const data = new FormData(e.currentTarget),
      answers: Record<string, string> = {};
    for (const key of ["Name", "Email", "Phone", "Best time"]) {
      answers[key] = String(data.get(key) || "").trim();
      if (!validate(key, answers[key])) {
        warn("Please check your " + key.toLowerCase() + ".");
        return;
      }
    }
    setState("saving");
    warn("");
    try {
      id.current ||= crypto.randomUUID();
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: id.current,
          interest: "callback",
          answers,
          consent: true,
        }),
      });
      if (!res.ok || !((await res.json()) as { saved: boolean }).saved)
        throw Error();
      setState("done");
    } catch {
      warn("We couldn’t confirm your request. Please try again.");
      setState("");
    }
  }
  return (
    <dialog ref={ref} aria-labelledby="callTitle" onCancel={close}>
      <button className="close" aria-label="Close" onClick={close}>
        ×
      </button>
      <div className="tag">{brand.name}</div>
      <h3 id="callTitle">
        {state === "done" ? "Request received." : "Request a strategy call."}
      </h3>
      {state === "done" ? (
        <p role="status">
          We’ll contact you to agree on a time. Your appointment is pending
          confirmation.
        </p>
      ) : (
        <>
          <p>
            We’ll map out a campaign and follow-up plan for your business and
            service area. Share your availability and we’ll confirm a time.
          </p>
          <form onSubmit={send}>
            <label>
              Name
              <input name="Name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Phone
              <input
                name="Phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={24}
              />
            </label>
            <label>
              Email
              <input
                name="Email"
                type="email"
                autoComplete="email"
                required
                maxLength={200}
              />
            </label>
            <label>
              Best time to call, including time zone
              <input
                name="Best time"
                placeholder="Friday afternoons, Central time"
                required
                maxLength={150}
              />
            </label>
            <small>
              By requesting a call, you agree that {brand.name} may store these
              details and contact you by phone or email about your request.
            </small>
            <div role="alert">{error}</div>
            <div className="actions">
              <button className="cta" disabled={state === "saving"}>
                {state === "saving" ? "Saving…" : "Request My Call"}
              </button>
            </div>
          </form>
        </>
      )}
    </dialog>
  );
}
