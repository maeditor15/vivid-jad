import View from "@/components/View";
import { html } from "@/content/portfolio";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/portfolio",
  "Video Editing Portfolio: Reels, YouTube, Real Estate | Vivid Jad",
  "Watch edits by Asjad Ali: podcast hooks, talking-head reels, e-commerce explainers, documentaries, real estate and faceless YouTube videos.",
);

export default function Page() {
  return <View id="portfolio" html={html} />;
}
