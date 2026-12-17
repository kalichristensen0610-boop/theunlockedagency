import { env } from "cloudflare:workers";
import { groups, validate } from "../../fields";
declare global {
  namespace Cloudflare {
    interface Env {
      DB: D1Database;
      GHL_INTAKE_URL?: string;
      GHL_INTAKE_TOKEN?: string;
    }
  }
}
export async function POST(req: Request) {
  const bad = () => new Response(null, { status: 400 });
  if (
    req.headers.get("content-type") !== "application/json" ||
    req.headers.get("sec-fetch-site") === "cross-site"
  )
    return bad();
  const raw = await req.text();
  if (raw.length > 16000) return bad();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return bad();
  }
  if (
    !data ||
    !["ownership", "managed", "blueprint", "crm", "callback"].includes(
      data.interest,
    ) ||
    data.consent !== true ||
    !data.answers ||
    !/^([a-f0-9-]{36})$/.test(data.id)
  )
    return bad();
  const keys =
    data.interest === "callback"
      ? ["Name", "Email", "Phone", "Best time"]
      : ["ownership", "managed"].includes(data.interest)
        ? groups.flat()
        : groups[0].slice(0, 3);
  if (
    !keys.every(
      (k) =>
        typeof data.answers[k] === "string" && validate(k, data.answers[k]),
    )
  )
    return bad();
  const answers = Object.fromEntries(
    keys.map((k) => [k, data.answers[k].trim()]),
  );
  const payload = {
    id: data.id,
    interest: data.interest,
    answers,
    consent: true,
    smsOptIn: false,
    emailMarketingOptIn: false,
  };
  const result = await env.DB.prepare(
    "INSERT OR IGNORE INTO applications(id,interest,email,answers) VALUES(?,?,?,?)",
  )
    .bind(data.id, data.interest, answers.Email, JSON.stringify(payload))
    .run();
  if (
    result.meta.changes &&
    env.GHL_INTAKE_URL?.startsWith("https://") &&
    env.GHL_INTAKE_TOKEN
  ) {
    let status = "pending";
    try {
      const response = await fetch(env.GHL_INTAKE_URL, {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(4500),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + env.GHL_INTAKE_TOKEN,
        },
        body: JSON.stringify(payload),
      });
      if (response.ok) status = "delivered";
    } catch {}
    await env.DB.prepare("UPDATE applications SET sync_status=? WHERE id=?")
      .bind(status, data.id)
      .run();
  }
  return Response.json({ saved: true });
}
