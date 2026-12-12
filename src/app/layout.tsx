import type { Metadata, Viewport } from "next";
import { Fraunces, Geist } from "next/font/google";

import { defaultSiteUrl } from "@/lib/env";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(defaultSiteUrl),
  applicationName: "Bookora",
  title: {
    default: "Bookora — appointment booking for small businesses",
    template: "%s · Bookora",
  },
  description:
    "Create your booking page, share your link, and let customers book appointments online. Bookora keeps services, availability and bookings in one simple place.",
  openGraph: {
    title: "Bookora — appointment booking for small businesses",
    description:
      "Create your booking page, share your link, and manage appointments in one simple place.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f8f7",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
