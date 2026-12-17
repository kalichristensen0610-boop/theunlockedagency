import "./globals.css";
import { brand as b } from "./brand";
const title = b.name + " | Lead generation for service-based businesses";
const description =
  "We build and launch a lead generation system for your service business, then coach you to run it. You own your accounts and leads.";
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
