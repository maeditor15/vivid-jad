import View from "@/components/View";
import { html } from "@/content/privacy";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/privacy",
  "Privacy Policy | Vivid Jad",
  "How the Vivid Jad website handles your information.",
);

export default function Page() {
  return <View id="privacy" html={html} />;
}
