import View from "@/components/View";
import { html } from "@/content/about";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/about",
  "About Asjad Ali, Freelance Video Editor | Vivid Jad",
  "Asjad Ali is a video editor with 3 years of experience. See how he works, from story cut to colour, sound, captions and motion graphics.",
);

export default function Page() {
  return <View id="about" html={html} />;
}
