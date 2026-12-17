"use client";
import { useEffect, useState } from "react";
import { brand, blue } from "./brand";
const lessons = [
  [
    "Digital Business Foundations",
    "Define your first service",
    "Name the job and service area",
    "Choose one way to request an estimate",
    "Write a one-sentence offer for [service] in [city] for [customer]. Use only verified details.",
    "Service|Service area|Request form",
  ],
  [
    "Artificial Intelligence",
    "Give AI a useful brief",
    "List verified facts and constraints",
    "Compare the draft with the source",
    "Using [approved service notes], write three homeowner questions and answers. Flag unknowns.",
    "Facts|Draft|Review",
  ],
  [
    "Websites & Landing Pages",
    "Build a quote request page",
    "Add project photos you have permission to use",
    "Submit a test quote from your phone",
    "Draft a mobile page for [trade] in [city]. Include a headline, project description and one quote form. Never invent reviews.",
    "Service page|Quote form|Confirmation",
  ],
  [
    "Marketing Strategy & Budget Allocation",
    "Set your ad limit",
    "Estimate gross profit per job",
    "Choose a test budget and review date",
    "Given [margin], [job value] and [capacity], compare three ad budgets. Show assumptions.",
    "Job margin|Ad limit|Review",
  ],
  [
    "Google Advertising",
    "Match searches to services",
    "Choose a service and area",
    "Test call and form tracking",
    "Group [search terms] by homeowner intent and flag unrelated requests for review.",
    "Local search|Service page|Call",
  ],
  [
    "Meta Advertising",
    "Show a finished project",
    "Choose a project with photo approval",
    "Check the inquiry form on mobile",
    "Write three Facebook ad drafts using [project details]. Give each one a different opening and one call to action.",
    "Project photo|Ad|Inquiry",
  ],
  [
    "CRM Infrastructure",
    "Route a new estimate request",
    "Map email, phone and source fields",
    "Confirm one test creates one contact",
    "Design a field map from [form fields] to [CRM fields]. Include a duplicate contact rule.",
    "Form|Contact|Owner",
  ],
  [
    "AI & Business Automation",
    "Set a follow-up rule",
    "Assign a callback to a team member",
    "Test the stop rule on a reply",
    "Write an internal reminder workflow for [service] estimates. Stop when booked, declined or answered.",
    "Estimate|Wait|Check status",
  ],
  [
    "Analytics & Optimization",
    "Connect spend to bookings",
    "Match jobs to campaign names",
    "Compare ad cost per booked customer",
    "Review this anonymized campaign summary [data]. Calculate cost per booked job and flag missing values.",
    "Campaign|Booking|Cost per job",
  ],
];
export function Preview({ buy }: { buy: () => void }) {
  const [i, choose] = useState(0),
    [checks, set] = useState<number[]>([]),
    [message, say] = useState("");
  const [name, title, a, b, prompt, map] = lessons[i];
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("lesson-checks") || "[]");
      if (Array.isArray(ids))
        set(ids.filter((x) => Number.isInteger(x) && x >= 0 && x < 18));
    } catch {}
  }, []);
  const content = [
    brand.name,
    name,
    title,
    ...[a, b].map((t, j) => (checks.includes(i * 2 + j) ? "[x] " : "[ ] ") + t),
    prompt,
    map.split("|").join(" → "),
  ].join("\n\n");
  return (
    <section className="light" id="blueprint">
      <div className="area wrap">
        <div className="tag">{blue.name} · Product preview</div>
        <h2>
          Less watching. <em>More building.</em>
        </h2>
        <div className="portal">
          <div>
            <b>Sample curriculum</b>
            <progress
              max={18}
              value={checks.length}
              aria-label="Checklist progress"
            />
            <small>{checks.length} of 18 tasks complete on this device</small>
            {lessons.map(([n], j) => (
              <button
                key={n}
                aria-pressed={i === j}
                onClick={() => {
                  choose(j);
                  say("");
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <div>
            <div className="tag">{name}</div>
            <h3>{title}</h3>
            <div className="flow">
              {map.split("|").map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
            {[a, b].map((t, j) => (
              <label className="check" key={t}>
                <input
                  type="checkbox"
                  checked={checks.includes(i * 2 + j)}
                  onChange={(e) => {
                    const id = i * 2 + j,
                      next = e.target.checked
                        ? [...checks, id]
                        : checks.filter((n) => n !== id);
                    set(next);
                    try {
                      localStorage.setItem(
                        "lesson-checks",
                        JSON.stringify(next),
                      );
                    } catch {}
                  }}
                />
                {t}
              </label>
            ))}
            <aside>
              <b>AI prompt</b>
              <p>{prompt}</p>
              <button
                className="link"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(prompt);
                    say("Copied");
                  } catch {
                    say("Select the prompt above to copy it manually.");
                  }
                }}
              >
                Copy prompt
              </button>{" "}
              <span role="status">{message}</span>
            </aside>
            <a
              className="link"
              download={"worksheet-" + (i + 1) + ".txt"}
              href={
                "data:text/plain;charset=utf-8," + encodeURIComponent(content)
              }
            >
              Download lesson worksheet
            </a>
          </div>
        </div>
        <div className="actions">
          <button className="cta" onClick={buy}>
            Get {blue.name.replace(/^The /, "the ")}
          </button>
          <small>Sample lessons only. No membership required.</small>
        </div>
      </div>
    </section>
  );
}
