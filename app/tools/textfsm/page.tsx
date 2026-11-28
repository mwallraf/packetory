import type { Metadata } from "next";
import { SITE_URL } from "@/app/sitemap";
import { ToolAbout } from "@/components/ToolAbout";
import { getToolBySlug } from "@/tools/registry";
import { TextFsmWorkspace } from "./TextFsmWorkspace";
import { example } from "./example";
import { faqItems } from "./faq-data";

const title = "Online TextFSM Parser — Packetory";
const tool = getToolBySlug("textfsm")!;
const url = `${SITE_URL}/tools/${tool.slug}`;

export const metadata: Metadata = {
  title,
  description: tool.description,
  alternates: { canonical: url },
  openGraph: { title, description: tool.description, url, type: "website" },
};

export default function TextFsmPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-[32px] leading-tight font-semibold">{tool.name}</h1>
      <p className="mt-2 text-muted-foreground">Turn device command output into structured rows. Parsing stays in your browser.</p>
      <div className="mt-6"><TextFsmWorkspace /></div>
      <ToolAbout slug="textfsm" faqItems={faqItems}>
        <p className="text-muted-foreground">
          In the workspace, select <strong>Start from an example</strong>, then <strong>Parse</strong>.
          The template captures the interface name and status. Each matching line creates one row.
        </p>
        <p className="mt-2 text-muted-foreground">
          Change an interface status from <code>up</code> to <code>down</code> and parse again to see the updated row.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-lg border bg-card p-3 font-mono text-sm"><code>{example.text}</code></pre>
      </ToolAbout>
    </main>
  );
}
