import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

const barlowCondensed = localFont({
  src: [
    {
      path: "../fonts/barlow-condensed-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/barlow-condensed-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/barlow-condensed-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakarta = localFont({
  src: [
    {
      path: "../fonts/plus-jakarta-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/plus-jakarta-sans-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/plus-jakarta-sans-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/plus-jakarta-sans-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "../fonts/jetbrains-mono-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/jetbrains-mono-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/jetbrains-mono-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZEALGYM | Central Bengaluru — Your Goal. Our Guidance. Your Transformation.",
  description:
    "ZEALGYM — 8,000 sq. ft. premium fitness studio in Central Bengaluru. Imported equipment, Hyrox, CrossFit, Strength & Conditioning, HIIT & Personal Training.",
  keywords: [
    "ZEALGYM",
    "Gym in Central Bengaluru",
    "Bengaluru fitness studio",
    "Strength training Bengaluru",
    "Personal training VISL Layout",
    "Weight loss and muscle building gym",
  ],
  openGraph: {
    title: "ZEALGYM | Central Bengaluru — Your Goal. Our Guidance. Your Transformation.",
    description:
      "Your Goal. Our Guidance. Your Transformation. Visit ZEALGYM at Demo Address, Central Bengaluru, Karnataka 560001.",
    type: "website",
    locale: "en_IN",
    siteName: "ZEALGYM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#080808] text-white antialiased selection:bg-accent selection:text-accent-ink">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
