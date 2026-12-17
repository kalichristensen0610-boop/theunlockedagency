import { reviews } from "../records";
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
  return <Stories reviews={await reviews()} />;
}
