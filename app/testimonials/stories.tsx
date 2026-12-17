"use client";
import { useRef, useState } from "react";
import { brand as b } from "../brand";
import { Callback } from "../callback";
const videos = [
  { file: "cta-plumbing-100", name: "CTA Plumbing 100", trade: "Plumbing · Nampa, Idaho" },
  { file: "aesthetics-barn", name: "The Aesthetics Barn", trade: "Medical aesthetics" },
];

export default function Stories({
  reviews,
}: {
  reviews: { id: string; author: string; business: string; quote: string }[];
}) {
  const [show, open] = useState(false),
    [state, set] = useState(""),
    id = useRef("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "saving") return;
    const fields = new FormData(e.currentTarget);
    set("saving");
    try {
      id.current ||= crypto.randomUUID();
      const response = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(fields),
          permission: fields.has("permission"),
          id: id.current,
        }),
      });
      if (
        !response.ok ||
        !((await response.json()) as { saved: boolean }).saved
      )
        throw Error();
      set("saved");
    } catch {
      set("error");
    }
  }
  return (
    <>
      <header className="wrap">
        <a className="logo" href="/">
          <img src={b.logo} alt={b.name} />
        </a>
        <a href="/">Home</a>
        <button
          className="member"
          onClick={() =>
            b.links.calendar ? location.assign(b.links.calendar) : open(true)
          }
        >
          Book a Call
        </button>
      </header>
      <main className="clientpage">
        <section className="drawing">
          <div className="area wrap video-stories">
            <div className="story-intro">
              <div className="tag">Client testimonials</div>
              <h1>In their <em>own words.</em></h1>
              <a className="link" href="#share">Share your experience</a>
            </div>
            {videos.map(({file, name, trade}) => (
              <figure key={file}>
                <video
                  controls playsInline preload="none"
                  width="512" height="910"
                  aria-label={name + " video testimonial"}
                  poster={`/${file}.webp`}
                  src={`/${file}.mp4`}
                  onPlay={event => {
                    const active = event.currentTarget;
                    document.querySelectorAll<HTMLVideoElement>(".video-stories video").forEach(video => {
                      if (video !== active) video.pause();
                    });
                  }}
                >
                  <a href={`/${file}.mp4`}>Watch {name}’s testimonial</a>
                </video>
                <figcaption><strong>{name}</strong>{trade}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        {reviews.map((r) => (
          <figure className="wrap area" key={r.id}>
            <blockquote>“{r.quote}”</blockquote>
            <figcaption>
              {r.author} · {r.business}
            </figcaption>
          </figure>
        ))}
        <section id="share" className="light">
          <div className="area wrap grid">
            <div>
              <div className="tag">For clients</div>
              <h2>
                Share your <em>experience.</em>
              </h2>
              <p>
                What did we build for your business? Describe how your team used
                it and what changed in your day-to-day operations.
              </p>
            </div>
            {state === "saved" ? (
              <div role="status">
                <h3>Thank you.</h3>
                <p>
                  Your feedback is saved for review. Nothing has been published.
                </p>
                <a href="/" className="link">
                  Back to home
                </a>
              </div>
            ) : (
              <form onSubmit={submit}>
                <label>
                  Your name
                  <input
                    name="author"
                    autoComplete="name"
                    maxLength={200}
                    required
                  />
                </label>
                <label>
                  Business name
                  <input
                    name="business"
                    autoComplete="organization"
                    maxLength={200}
                    required
                  />
                </label>
                <label>
                  Email (kept private)
                  <input
                    name="email"
                    autoComplete="email"
                    type="email"
                    maxLength={200}
                    required
                  />
                </label>
                <label>
                  Your experience
                  <textarea name="quote" rows={5} maxLength={1500} required />
                </label>
                <label className="check">
                  <input type="checkbox" name="permission" />
                  I’m happy for {b.name} to publish my comments, name and
                  business after review.
                </label>
                <small>Leave this unchecked to share feedback privately.</small>
                <div role="alert">
                  {state === "error"
                    ? "We couldn’t save your feedback. Check your details and try again."
                    : ""}
                </div>
                <div className="actions">
                  <button disabled={state === "saving"} className="cta">
                    {state === "saving" ? "Sending…" : "Send Feedback"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>
      {show && <Callback close={() => open(false)} />}
    </>
  );
}
