"use client";
import { useEffect, useRef, useState } from "react";
const fmt = (x: number, unit: string) =>
  (unit === "$" ? "$" : "") +
  x.toLocaleString("en-US", { maximumFractionDigits: 2 }) +
  (unit === "×" ? "×" : "");
function Amount({ x, unit = "$" }: { x: number | null; unit?: string }) {
  const ref = useRef<HTMLSpanElement>(null),
    prev = useRef(x || 0);
  useEffect(() => {
    const n = ref.current;
    if (!n || x === null) return;
    const start = performance.now(),
      from = prev.current;
    prev.current = x;
    if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    function tick(t: number) {
      let p = Math.min(1, Math.max(0, (t - start) / 380));
      n!.textContent = fmt(from + (x! - from) * (1 - (1 - p) ** 3), unit);
      if (p < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [x, unit]);
  return <span ref={ref}>{x === null ? "—" : fmt(x, unit)}</span>;
}
export function compute(v: number[], performance: boolean) {
  const [a, b, c, d, e] = v;
  if (!performance)
    return [12 * a, 12 * b, 12 * c, 12 * (a + b + c), a * d * 0.12];
  const leads = b ? a / b : null,
    customers = leads === null ? null : (leads * c) / 100,
    revenue = customers === null ? null : customers * d;
  return [
    leads,
    customers,
    revenue,
    customers ? a / customers : null,
    a && revenue !== null ? revenue / a : null,
    revenue === null ? null : (revenue * e) / 100 - a,
  ];
}
export function Calculator({ performance = false }) {
  const [values, set] = useState(
    (performance ? [3000, 75, 25, 2500, 40] : [2000, 3000, 0, 100]).map(String),
  );
  const labels = performance
    ? [
        "Monthly ad budget",
        "Estimated cost per lead",
        "Lead-to-customer rate",
        "Average transaction",
        "Gross profit margin",
      ]
    : [
        "Monthly agency management fee",
        "Monthly advertising budget",
        "Monthly marketing software",
        "Share of fees to reallocate",
      ];
  const rows = performance
    ? [
        "Estimated leads",
        "Estimated customers",
        "Revenue",
        "Ad cost per customer",
        "Return on ad spend",
        "Gross profit after ads",
      ]
    : [
        "Management fees",
        "Advertising",
        "Software",
        "Total annual expenditure",
        "Potential extra ad budget",
      ];
  const pct = performance ? [2, 4] : [3],
    valid = values.every(
      (s, i) =>
        s.trim() !== "" &&
        +s >= 0 &&
        +s <= (pct.includes(i) ? 100 : 100000000) &&
        (+s === 0 || +s >= 0.01),
    );
  const v = values.map(Number),
    r = compute(v, performance),
    show = valid && (!performance || v[1] > 0);
  const bars = performance
    ? [(r[0] || 0) - (r[1] || 0), r[1]]
    : [r[1], r[0], r[2]];
  return (
    <section className="light" id={performance ? "performance" : "fees"}>
      <div className="area wrap">
        <div className="tag">
          {performance ? "Marketing performance" : "The cost of dependency"}
        </div>
        <h2>
          {performance ? (
            <>
              What do the numbers <em>tell you?</em>
            </>
          ) : (
            <>
              What could you do with the money you’re paying in{" "}
              <em>management fees?</em>
            </>
          )}
        </h2>
        <div className="grid">
          <div>
            {labels.map((label, i) => (
              <label className="field" key={label}>
                {label}
                <span>
                  {!pct.includes(i) && "$"}
                  <input
                    aria-label={label}
                    type="number"
                    min={0}
                    max={pct.includes(i) ? 100 : 100000000}
                    step="any"
                    inputMode="decimal"
                    value={values[i]}
                    onChange={(e) =>
                      set(values.map((s, j) => (i === j ? e.target.value : s)))
                    }
                  />
                  {pct.includes(i) && "%"}
                </span>
              </label>
            ))}
            {!show && (
              <p role="alert">
                {!valid
                  ? "Enter nonnegative amounts up to $100 million and percentages up to 100. Minimum positive input is 0.01."
                  : "Enter a cost per lead greater than zero."}
              </p>
            )}
            <small>
              {performance
                ? "Illustrative monthly projections, not guaranteed performance. Estimates use unrounded averages, count ad spend only for acquisition cost and exclude other operating expenses."
                : "Professional management can be valuable. Managing in-house takes time and expertise. Moving fees to ads doesn’t guarantee better results or more revenue."}
            </small>
          </div>
          <div className="results" aria-live="polite">
            <div className="tag">
              {performance ? "Monthly estimate" : "Annual breakdown"}
            </div>
            <div className="bar" aria-hidden>
              {bars.map((x, i) => (
                <i
                  key={i}
                  style={{
                    width:
                      show && x
                        ? (100 * x) /
                            (bars.reduce<number>((a, b) => a + (b || 0), 0) ||
                              1) +
                          "%"
                        : 0,
                  }}
                />
              ))}
            </div>
            <div className="legend">
              {(performance
                ? ["Unconverted leads", "Customers"]
                : ["Advertising", "Management", "Software"]
              ).map((x, i) => (
                <span key={i}>{x}</span>
              ))}
            </div>
            {rows.map((label, i) => (
              <div className="metric" key={label}>
                {label}
                <Amount
                  x={show ? r[i] : null}
                  unit={
                    performance && i < 2
                      ? ""
                      : performance && i === 4
                        ? "×"
                        : "$"
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
