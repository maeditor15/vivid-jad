import type { Metadata, Viewport } from "next";
import Nav from "@/components/Nav";
import Engine from "@/components/Engine";
import { SITE, jsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Vivid Jad · Asjad Ali, video editor", template: "%s · Vivid Jad" },
  description:
    "Asjad Ali edits as Vivid Jad: reels, talking heads, documentaries, real estate and YouTube videos that people stop scrolling for.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400..500&family=Instrument+Sans:wdth,wght@75..100,400..700&display=swap"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Nav />
        <div id="page">{children}</div>
        <nav id="rail" aria-label="On this page"></nav>
        <Engine />
      </body>
    </html>
  );
}
