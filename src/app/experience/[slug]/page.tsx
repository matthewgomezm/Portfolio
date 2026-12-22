import type { Metadata } from "next";
import { EntryPage } from "@/components/entry";
import { entryId, experience } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return experience.map((entry) => ({ slug: entryId(entry) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = experience.find((item) => entryId(item) === slug);
  return { title: entry?.title };
}

export default async function ExperienceEntryPage({ params }: Props) {
  return <EntryPage entries={experience} slug={(await params).slug} base="/experience/" />;
}
