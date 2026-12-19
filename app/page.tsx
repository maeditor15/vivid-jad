import { html } from "@/content/home";

export default function Page() {
  return <main className="view" id="v-home" dangerouslySetInnerHTML={{ __html: html }} />;
}
