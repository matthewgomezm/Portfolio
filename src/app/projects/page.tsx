import type { Metadata } from "next";
import { EntryList, Paragraph } from "@/components/entry";
import { Page } from "@/components/page";
import { contributions, projects } from "@/lib/content";

export const metadata: Metadata = { title: "Portfolio" };

export default function ProjectsPage() {
  return (
    <Page title="Portfolio" archive>
      <EntryList entries={projects} base="/projects/" />

      <section aria-labelledby="open-source">
        <h2 id="open-source">Open Source</h2>
        {contributions.map((entry) => (
          <article key={entry.title} className="mt-6 mb-10">
            <h3 className="mt-0! mb-1! text-lg!">
              <a href={entry.href} target="_blank" rel="noopener noreferrer" className="text-link">
                {entry.project}
              </a>
            </h3>
            <p className="mb-2! text-sm text-muted-foreground">
              {entry.title}, {entry.date}
            </p>
            <div className="max-w-[75ch] text-sm">
              <Paragraph parts={entry.body} />
            </div>
          </article>
        ))}
      </section>
    </Page>
  );
}
