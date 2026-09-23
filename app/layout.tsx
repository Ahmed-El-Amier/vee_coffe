import type { Metadata, Viewport } from "next";
import { Baloo_2 } from "next/font/google";
import "./globals.css";

/* Brand type, self-hosted via next/font (no Google requests from the
   browser). EN-only site: Baloo 2. (Arabic fonts removed 2026-09-23.) */
const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

/* STEP 4 — tab title + WhatsApp/link preview. NOTE: the preview image
   needs an ABSOLUTE url, so `metadataBase` must be set once the real
   domain is known (deployment step) — until then the path stays relative
   and previews may not resolve. */
export const metadata: Metadata = {
  title: "Vee Coffee — Brewed to Brighten Your Day",
  description:
    "Vee Coffee menu — peace of mind begins with your drink. Coffee crafted with care, for beautiful moments.",
  icons: {
    icon: "/brand/girl-mark.png",
  },
  openGraph: {
    title: "Vee Coffee — Brewed to Brighten Your Day",
    description:
      "Vee Coffee menu. Coffee crafted with care, for beautiful moments.",
    images: [
      {
        url: "/brand/hero-poster.jpg",
        width: 1086,
        height: 1448,
        alt: "Vee Coffee",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vee Coffee — Brewed to Brighten Your Day",
    description: "Vee Coffee menu. Coffee crafted with care, for beautiful moments.",
    images: ["/brand/hero-poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#273c33",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={baloo.variable}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
