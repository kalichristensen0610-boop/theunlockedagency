import "./globals.css";
import { brand as b } from "./brand";
const title = b.name + " | Bring your marketing in-house";
const description =
  "Our team builds your website, connects your CRM and teaches you to run ads for your service business in 12 weeks. Book a free 30-minute call.";
export const metadata = {
  metadataBase: new URL(b.origin),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [new URL("/lock-preview.jpg", b.origin).href],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [new URL("/lock-preview.jpg", b.origin).href],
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
