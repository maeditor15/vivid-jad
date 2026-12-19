import { html } from "@/content/contact";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return <main className="view" id="v-contact" dangerouslySetInnerHTML={{ __html: html }} />;
}
