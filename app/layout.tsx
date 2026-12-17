import "./globals.css";
import { brand as b } from "./brand";
const title = b.name + " | In-house marketing for contractors & service businesses";
const description =
  "We build websites, connect CRMs and teach contractors and service-based businesses to run their own ads. Meet our team to discuss the 12-week build and coaching program.";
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
