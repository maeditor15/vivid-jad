import { html } from "@/content/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Portfolio" };

export default function Page() {
  return <main className="view" id="v-portfolio" dangerouslySetInnerHTML={{ __html: html }} />;
}
