import type { Metadata } from "next";

export const SITE = "https://vivid-jad.vercel.app";

/* Title, description, canonical link and share card for one page. */
export function seo(path: string, title: string, description: string): Metadata {
  const image = { url: "/og.jpg", width: 1200, height: 630, alt: "Asjad Ali, video editor behind Vivid Jad" };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Vivid Jad", locale: "en_US", url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/* Tells search engines that Asjad Ali and Vivid Jad are the same editor. */
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": SITE + "/#site", url: SITE + "/", name: "Vivid Jad", alternateName: "Vivid Jad by Asjad Ali", inLanguage: "en", publisher: { "@id": SITE + "/#asjad" } },
    {
      "@type": "Person",
      "@id": SITE + "/#asjad",
      name: "Asjad Ali",
      alternateName: "Vivid Jad",
      jobTitle: "Video editor",
      description: "Video editor with 3 years of experience in talking heads, podcasts, explainers, documentaries, real estate and YouTube videos.",
      url: SITE + "/",
      image: SITE + "/asjad-ali.webp",
      knowsAbout: ["Video editing", "Motion graphics", "Real estate video editing", "Podcast editing", "YouTube video editing", "Short-form reels", "Documentary editing", "Color grading", "Sound design"],
      sameAs: [
        "https://www.upwork.com/freelancers/~011a7bf278516e4e4d",
        "https://www.fiverr.com/asjadali15",
        "https://www.linkedin.com/in/asjad-ali-565809395",
        "https://www.instagram.com/ma.editor15/",
      ],
    },
  ],
};
