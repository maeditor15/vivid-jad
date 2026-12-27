import View from "@/components/View";
import { html } from "@/content/about";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return <View id="about" html={html} />;
}
