import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE } from "@/lib/site";
import Footer from "./components/footer";
import Header from "./components/header";
import "./globals.css";

const mona = localFont({
  src: "./fonts/mona-sans.woff2",
  variable: "--font-mona",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

const martian = localFont({
  src: "./fonts/martian-mono.woff2",
  variable: "--font-martian",
  weight: "100 800",
  declarations: [{ prop: "font-stretch", value: "75% 112.5%" }],
  adjustFontFallback: false,
});

const title = "Gaurav Patil, agentic AI engineer";
const description =
  "I’m Gaurav Patil, an AI engineer in Mumbai. I build healthcare agents at Digital Health Associates, and OpenDual, an open-source personal agent.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s, Gaurav Patil" },
  description,
  alternates: { canonical: "./" },
  openGraph: { title, description, url: "/", siteName: "Gaurav Patil", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#08080a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${mona.variable} ${martian.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-30 bg-ink text-page focus:not-sr-only focus:fixed focus:px-4 focus:py-2 focus:top-3 focus:left-4"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
