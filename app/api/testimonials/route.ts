import { save } from "../../records";
import { validate } from "../../fields";
export async function POST(req: Request) {
  const invalid = () => new Response(null, { status: 400 });
  if (
    req.headers.get("content-type") !== "application/json" ||
    req.headers.get("sec-fetch-site") === "cross-site"
  )
    return invalid();
  const raw = await req.text();
  if (raw.length > 9000) return invalid();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return invalid();
  }
  if (
    !data ||
    typeof data.id !== "string" ||
    !/^[a-f0-9-]{36}$/.test(data.id) ||
    !["author", "business", "email", "quote"].every(
      (key) =>
        typeof data[key] === "string" &&
        data[key].trim() &&
        data[key].length <= (key === "quote" ? 1500 : 200),
    ) ||
    !validate("Email", data.email)
  )
    return invalid();
  const {id,author,business,email,quote,permission}=data;
  await save("feedback",id,{id,author,business,email,quote,permission:permission===true,approved:false});
  return Response.json({ saved: true });
}
