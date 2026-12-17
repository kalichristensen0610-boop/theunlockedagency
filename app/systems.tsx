"use client";
import { useEffect, useState, useRef } from "react";
import { brand } from "./brand";
const steps = [
  [
    "Architect",
    "We review your tools, ad spend and goals. Then we map how an inquiry should move from first click to booked work.",
  ],
  [
    "Implement",
    "We build the agreed pieces, from landing pages and campaigns to tracking, CRM and automated follow-up. We test the connections with a sample lead.",
  ],
  [
    "Equip",
    "Your team learns to change a budget, route a request and read the dashboard. We leave you with guides, AI prompts and documented workflows.",
  ],
  [
    "Transfer",
    "We hand over the agreed accounts, assets and access. Run them yourself, train another employee or keep us involved.",
  ],
];
const nodes = [
  [
    "Websites",
    "Give customers a place to see real projects and request work. Track calls and form submissions.",
  ],
  [
    "Landing pages",
    "Match each campaign to a focused page and send the inquiry source into your CRM.",
  ],
  [
    "Advertising",
    "Test Google Search, eligible Local Services Ads or Facebook and Instagram campaigns against a defined budget.",
  ],
  [
    "AI",
    "Turn approved project notes into ad drafts and internal job summaries for your team to check.",
  ],
  [
    "CRM",
    "Connect requests to a single contact record, assign an owner and schedule an appointment.",
  ],
  [
    "Automation",
    "Trigger follow-up tasks and appointment reminders. Request an honest review after work is complete.",
  ],
  [
    "Analytics",
    "Connect conversion tracking and campaign costs to booked work in a reporting dashboard.",
  ],
  [
    "Local visibility",
    "Link your Google Business Profile and local listings to relevant service pages. Use local SEO to help customers find you.",
  ],
];
const point = (i: number) =>
  [
    50 + 39 * Math.sin((i * Math.PI) / 4),
    50 - 39 * Math.cos((i * Math.PI) / 4),
  ].map((x) => Math.round(x * 100) / 100);
function Network({
  stage,
  onPick,
}: {
  stage?: number;
  onPick?: (i: number) => void;
}) {
  const [active, change] = useState(0);
  const pick = (i: number) => {
    change(i);
    onPick?.(i);
  };
  return (
    <div className="network">
      <div className={"orb " + (stage === undefined ? "" : "evolving")}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="39" />
          <circle cx="50" cy="50" r="29" />
          {nodes.map(([name], i) => {
            const [x, y] = point(i);
            return (
              <path
                key={name}
                opacity={
                  stage === undefined
                    ? i === active
                      ? 1
                      : 0.45
                    : i < 2 * (stage + 1)
                      ? 1
                      : 0.08
                }
                d={"M50 50 L" + x + " " + y}
              />
            );
          })}
        </svg>
        <strong>
          {stage === undefined ? "Your business" : steps[stage][0]}
        </strong>
        {nodes.map(([n], i) => {
          const [x, y] = point(i),
            style = { left: x + "%", top: y + "%" };
          return stage === undefined ? (
            <button
              key={n}
              style={style}
              aria-pressed={active === i}
              onClick={() => pick(i)}
              onFocus={() => pick(i)}
              onMouseEnter={() => pick(i)}
            >
              {n}
            </button>
          ) : (
            <span
              key={n}
              style={{ ...style, opacity: i < 2 * (stage + 1) ? 1 : 0.2 }}
            >
              {n}
            </span>
          );
        })}
      </div>
    </div>
  );
}
export function Method() {
  const [stage, set] = useState(0),
    ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      let index = 0;
      ref.current?.querySelectorAll("article").forEach((a, i) => {
        if (a.getBoundingClientRect().top < innerHeight * 0.58) index = i;
      });
      set(index);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  return (
    <section id="method" className="area wrap">
      <div className="tag">{brand.method}</div>
      <h2>
        Built by us. <em>Owned by you.</em>
      </h2>
      <div className="grid journey">
        <div className="pin">
          <Network stage={stage} />
        </div>
        <div ref={ref}>
          {steps.map(([t, s], i) => (
            <article key={t} className={i === stage ? "on" : ""}>
              <div className="tag">0{i + 1}</div>
              <h3>{t}</h3>
              <p>{s}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Ecosystem() {
  const [index, show] = useState(0);
  return (
    <section id="how">
      <div className="wrap area grid">
        <div>
          <div className="tag">How it works</div>
          <h2>
            More than marketing.
            <br />
            <em>Your entire digital ecosystem.</em>
          </h2>
          <p>Select a component to see how it connects.</p>
          <aside aria-live="polite">
            <b>{nodes[index][0]}</b>
            <p>{nodes[index][1]}</p>
          </aside>
        </div>
        <Network onPick={show} />
      </div>
    </section>
  );
}
export function AI() {
  const [run, set] = useState(1);
  return (
    <section className="light">
      <div className="wrap area grid">
        <div>
          <div className="tag">AI in practice</div>
          <h2>
            You don’t need to become a developer.{" "}
            <em>You need to know how to leverage one.</em>
          </h2>
          <p>
            Use Claude and ChatGPT to draft ads, analyze results and turn
            routine tasks into team instructions. Use Codex to update your site
            or build a reporting dashboard. We teach you how to check the work
            before it goes live.
          </p>
        </div>
        <div className="results demo">
          <div className="tag">Simulated workflow</div>
          <p>
            “When a roof inspection request comes in, assign a callback. Remind
            the estimator tomorrow only if the homeowner hasn’t booked.”
          </p>
          <div key={run}>
            {[
              "Form submitted · Roof inspection",
              "Match contact · Save inquiry source",
              "Assign callback · Estimating team",
              "Wait one day · Check appointment",
              "Booked? Stop. Otherwise, remind estimator.",
            ].map((s, i) => (
              <div
                className="line"
                key={s}
                style={{ animationDelay: i * 0.4 + "s" }}
              >
                {s}
              </div>
            ))}
          </div>
          <button className="link" onClick={() => set(run + 1)}>
            Replay demo
          </button>
        </div>
      </div>
    </section>
  );
}
export function CRM({ join }: { join: () => void }) {
  const [i, pick] = useState(0);
  const panes = [
    [
      "Pipeline",
      "New inquiry|Roof inspection|Contact assigned",
      "Estimate sent|Patio cover|Check Friday",
      "Booked|Gutter install|Tuesday",
    ],
    [
      "Contacts",
      "Jordan R.|Roof inspection|New lead",
      "Casey T.|Patio cover|Estimate sent",
      "Taylor S.|Gutter install|Booked",
    ],
    [
      "Calendar",
      "Tue 9 AM|Gutter install|Crew A",
      "Wed 2 PM|Inspection|Estimator",
      "Fri 10 AM|Follow-up|Office",
    ],
    [
      "Workflows",
      "Appointment|SMS reminder|Opted in",
      "Open estimate|Follow-up email|Scheduled",
      "Job complete|Review request|Queued",
    ],
    [
      "Reports",
      "New inquiries|12|This week",
      "Estimates|6|This week",
      "Bookings|3|This week",
    ],
  ];
  return (
    <section className="wrap grid area">
      <div>
        <div className="tag">{brand.crm} · Optional CRM</div>
        <h2>
          One connected system. <em>Less software chaos.</em>
        </h2>
        <p>
          Keep your CRM or subscribe to our GoHighLevel-powered platform.
          Neither the self-guided nor the team build requires a subscription.
          Licensed software access depends on an active plan and provider terms.
        </p>
        <button className="link" onClick={join}>
          Explore {brand.crm}
        </button>
      </div>
      <div className="dash">
        <div className="tag">Dashboard preview · Sample data</div>
        <div className="tabs">
          {panes.map(([t], j) => (
            <button key={t} aria-pressed={i === j} onClick={() => pick(j)}>
              {t}
            </button>
          ))}
        </div>
        <h3>{panes[i][0]}</h3>
        {panes[i].slice(1).map((row) => (
          <div className="record" key={row}>
            {row.split("|").map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
