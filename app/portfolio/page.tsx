import View from "@/components/View";
import { html } from "@/content/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Portfolio" };

export default function Page() {
  return <View id="portfolio" html={html} />;
}
