import type { Metadata } from "next";
import { EntryList } from "@/components/entry";
import { Page } from "@/components/page";
import { projects } from "@/lib/content";

export const metadata: Metadata = { title: "Portfolio" };

export default function ProjectsPage() {
  return (
    <Page title="Portfolio" archive>
      <EntryList entries={projects} base="/projects/" />
    </Page>
  );
}
