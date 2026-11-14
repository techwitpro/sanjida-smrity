import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Geist } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sanjidasmrity.com"),
  title: "Sanjida Smrity — Brand & UI/UX Designer",
  description:
    "Sanjida Smrity is a Top Rated brand identity and UI/UX designer and co-founder of Techwitpro. 2,320+ projects for clients in 74 countries — logos, brand systems, planners, book covers and Figma product design.",
  openGraph: {
    title: "Sanjida Smrity — Brand & UI/UX Designer",
    description:
      "Brands people fall for. Logos, identity systems, planners, book covers and Figma UI — 2,320+ projects across 74 countries.",
    images: ["/images/sanjida-portrait.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fff6f4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable} ${caveat.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
