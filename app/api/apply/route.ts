import { save } from "../../records";
import { groups, validate } from "../../fields";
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
  await save("callbacks",data.id,payload);
  return Response.json({ saved: true });
}
