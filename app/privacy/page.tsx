import { html } from "@/content/privacy";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return <main className="view" id="v-privacy" dangerouslySetInnerHTML={{ __html: html }} />;
}
