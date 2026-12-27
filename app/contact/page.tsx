import View from "@/components/View";
import { html } from "@/content/contact";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return <View id="contact" html={html} />;
}
