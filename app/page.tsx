import View from "@/components/View";
import { html } from "@/content/home";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/",
  "Vivid Jad | Asjad Ali, Video Editor for YouTube, Podcasts and Real Estate",
  "Asjad Ali edits as Vivid Jad: podcasts, talking heads, explainers, documentaries, real estate and YouTube videos, from raw footage to final export. Watch the work.",
);

export default function Page() {
  return <View id="home" html={html} />;
}
