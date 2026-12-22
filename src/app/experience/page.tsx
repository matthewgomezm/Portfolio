import type { Metadata } from "next";
import { Credit, EntryList, Paragraph } from "@/components/entry";
import { Page } from "@/components/page";
import { experience, otherExperiences, type OtherExperience } from "@/lib/content";
import { asset } from "@/lib/site";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <Page title="Experience" archive>
      <EntryList entries={experience} base="/experience/" />

      <section aria-labelledby="other-experiences">
        <h2 id="other-experiences">Other Experiences</h2>
        {otherExperiences.map((entry) => (
          <article key={entry.title} className="mt-6 mb-10">
            <h3 className="mt-0! mb-1! text-lg!">
              {entry.href ? (
                <a href={entry.href} target="_blank" rel="noopener noreferrer" className="text-link">
                  {entry.title}
                </a>
              ) : (
                entry.title
              )}
            </h3>
            <p className="mb-2! text-sm text-muted-foreground">
              {entry.date}, {entry.place}
            </p>
            <div className="max-w-[75ch] text-sm">
              <Paragraph parts={entry.body} />
            </div>
            {entry.photo && <Photo photo={entry.photo} />}
          </article>
        ))}
      </section>
    </Page>
  );
}

// Wide photos get more room than tall ones.
function Photo({ photo }: { photo: NonNullable<OtherExperience["photo"]> }) {
  const maxWidth = photo.width > photo.height ? 640 : 420;
  return (
    <figure style={{ maxWidth }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, widths are pre-built */}
      <img
        src={asset(photo.src)}
        srcSet={[...(photo.smaller ?? []), photo].map((file) => `${asset(file.src)} ${file.width}w`).join(", ")}
        sizes={`(min-width: ${maxWidth + 32}px) ${maxWidth}px, 100vw`}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        className="h-auto w-full rounded-[4px] bg-muted"
      />
      {photo.credit && <Credit>{photo.credit}</Credit>}
    </figure>
  );
}
