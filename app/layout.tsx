import type { Metadata, Viewport } from "next";
import Nav from "@/components/Nav";
import Engine from "@/components/Engine";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Vivid Jad · Asjad Ali, video editor", template: "%s · Vivid Jad" },
  description:
    "Asjad Ali edits as Vivid Jad: reels, talking heads, documentaries, real estate and YouTube videos that people stop scrolling for.",
  other: { "google-adsense-account": "ca-pub-8069484463938696" },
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
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:ital,wdth,wght@0,62..125,400..900;1,62..125,400..900&family=Caveat:wght@500;700&family=Instrument+Serif&family=Space+Mono:wght@400;700&display=swap"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8069484463938696"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <Nav />
        <div id="page" style={{ position: "relative" }}>
          <svg id="cable" aria-hidden="true">
            <path className="gl" id="cg" />
            <path className="ln" id="cl" />
            <g id="nodes"></g>
            <circle className="hg" id="hg" r="14" />
            <circle className="hd" id="hdot" r="5" />
          </svg>
          {children}
        </div>
        <Engine />
      </body>
    </html>
  );
}
