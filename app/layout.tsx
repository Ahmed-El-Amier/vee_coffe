import type { Metadata, Viewport } from "next";
import { Aref_Ruqaa, Baloo_2, Cairo } from "next/font/google";
import "./globals.css";

/* STEP 1 — brand type, self-hosted via next/font (no Google requests
   from the browser). Variables are mapped to utilities in globals.css
   (@theme --font-ar-display / --font-ar / --font-en). */
const aref = Aref_Ruqaa({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-aref",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${aref.variable} ${cairo.variable} ${baloo.variable}`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
