import type { Metadata, Viewport } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Python Backend / AI Engineer and Technical Lead — Django, DRF, FastAPI, Celery, PostgreSQL, LangGraph and RAG. 5 years building reconciliation, ETL and agent systems that stay measurable and auditable.";

export const metadata: Metadata = {
  metadataBase: new URL("https://keshavsharma.vercel.app"),
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description,
  keywords: [
    "Keshav Sharma",
    "Python Backend Engineer",
    "AI Engineer",
    "Django",
    "FastAPI",
    "LangGraph",
    "RAG",
    "Technical Lead",
    "Gurgaon",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  openGraph: {
    type: "website",
    title: `${profile.name} — ${profile.title}`,
    description,
    siteName: `${profile.name} · Portfolio`,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.title}`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#04040a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Browser extensions (Bitdefender, Grammarly, password managers) stamp
    // attributes onto <html> and <body> before React hydrates. Suppressing here
    // stops that from being reported as an app bug. React only suppresses one
    // level deep, so extensions that touch nested nodes will still warn — that
    // is the extension, not this site; check in a window with them disabled.
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${outfit.variable} ${jetbrains.variable} noise antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
