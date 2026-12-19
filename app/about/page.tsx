import { html } from "@/content/about";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return <main className="view" id="v-about" dangerouslySetInnerHTML={{ __html: html }} />;
}
