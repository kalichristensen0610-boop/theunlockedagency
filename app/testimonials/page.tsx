import { env } from "cloudflare:workers";
import { brand } from "../brand";
import Stories from "./stories";
export const dynamic = "force-dynamic";
const title = "Client testimonials | " + brand.name;
export const metadata = {
  title,
  description:
    "Feedback from service business owners. Share your experience working with " +
    brand.name +
    ".",
};
export default async function Testimonials() {
  const rows = await env.DB.prepare(
    "SELECT id,author,business,quote FROM testimonials WHERE approved=1 AND permission=1 ORDER BY submitted_at DESC",
  ).all<{ id: string; author: string; business: string; quote: string }>();
  return <Stories reviews={rows.results} />;
}
