import "./globals.css";
import { brand as b } from "./brand";
const title = b.name + " | Own your marketing systems";
const description =
  "We build social media ads, landing pages and follow-up systems in your own accounts. Learn to run them with 12 weeks of coaching for service businesses.";
export const metadata = {
  metadataBase: new URL(b.origin),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [new URL(b.portrait, b.origin).href],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [new URL(b.portrait, b.origin).href],
  },
  icons: { icon: b.logo },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={
          {
            "--ink": b.colors.ink,
            "--paper": b.colors.paper,
            "--g": b.colors.green,
            "--gray": b.colors.charcoal,
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
