import View from "@/components/View";
import { html } from "@/content/contact";
import { seo } from "@/lib/seo";

export const metadata = seo(
  "/contact",
  "Hire a Video Editor: Contact Asjad Ali | Vivid Jad",
  "Need a video editor? Send Asjad Ali your footage and your goal by WhatsApp or email, or hire him on Upwork or Fiverr.",
);

export default function Page() {
  return <View id="contact" html={html} />;
}
