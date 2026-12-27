import View from "@/components/View";
import { html } from "@/content/privacy";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return <View id="privacy" html={html} />;
}
