import { pageMetadata } from "@/content/metadata";
import { About } from "@/components/about/About";
import { PageScene } from "@/components/site/PageScene";

export const metadata = pageMetadata("/about", "About");

export default function AboutPage() {
  return <PageScene route="/about"><About /></PageScene>;
}
