import type { Metadata } from "next";
import { EntryPage } from "@/components/entry";
import { entryId, projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((entry) => ({ slug: entryId(entry) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = projects.find((item) => entryId(item) === slug);
  return { title: entry?.title };
}

export default async function ProjectPage({ params }: Props) {
  return <EntryPage entries={projects} slug={(await params).slug} base="/projects/" />;
}
