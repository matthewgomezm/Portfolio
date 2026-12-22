import Image from "next/image";
import Link from "next/link";
import { entryId, type Entry, type Media, type TextPart } from "@/lib/content";
import { asset } from "@/lib/site";
import { ClipPlayer } from "@/components/clip-player";
import { OllamaLogo } from "@/components/icons";
import { Page } from "@/components/page";

const graphics = { ollama: OllamaLogo };

export const button =
  "inline-flex min-h-10 cursor-pointer items-center rounded-[4px] bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-[#333] disabled:opacity-65";

function GraphicPanel({ media, className }: { media: Extract<Media, { kind: "graphic" }>; className: string }) {
  const Graphic = graphics[media.graphic];
  return (
    <div role="img" aria-label={media.label} className={`grid aspect-[5/3] place-items-center rounded-[4px] bg-secondary ${className}`}>
      <Graphic className="w-1/2" />
    </div>
  );
}

export function Credit({ children }: { children: string }) {
  return <figcaption className="mt-2 font-caption text-xs text-muted-foreground">{children}</figcaption>;
}

// The still shown in a list: the image itself, or the first clip's poster.
function Teaser({ media }: { media: Media }) {
  const size = "w-full max-w-[500px]";
  if (media.kind === "graphic") return <GraphicPanel media={media} className={size} />;
  const image =
    media.kind === "image"
      ? media
      : { src: media.clips[0].poster, alt: media.clips[0].label, width: media.clips[0].width, height: media.clips[0].height };
  return (
    <figure className={size}>
      <Image
        src={asset(image.src)}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="aspect-[5/3] w-full rounded-[4px] bg-muted object-cover"
      />
      {media.kind === "image" && media.credit && <Credit>{media.credit}</Credit>}
    </figure>
  );
}

function EntryMedia({ media }: { media: Media }) {
  if (media.kind === "graphic") return <GraphicPanel media={media} className="mb-6 w-full" />;
  if (media.kind === "video") {
    return <ClipPlayer clips={media.clips} sizes="(min-width: 1280px) 780px, 100vw" className="mb-6" />;
  }
  return (
    <figure className="mb-6">
      <Image
        src={asset(media.src)}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading="eager"
        className="h-auto w-full rounded-[4px] bg-muted"
      />
      {media.credit && <Credit>{media.credit}</Credit>}
    </figure>
  );
}

export function Paragraph({ parts }: { parts: TextPart[] }) {
  return (
    <p>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <a key={i} href={part.href} target="_blank" rel="noopener noreferrer" className="text-link">
            {part.text}
          </a>
        )
      )}
    </p>
  );
}

function Byline({ entry, className = "" }: { entry: Entry; className?: string }) {
  return (
    <p className={`text-sm text-muted-foreground ${className}`}>
      {entry.org}
      {entry.dates && (
        <>
          <br />
          {entry.dates}
        </>
      )}
    </p>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
      <span id="tags-label" className="mr-1 font-bold">
        Tags:
      </span>
      {tags.map((tag) => (
        <span key={tag} className="rounded-[4px] border border-input px-2.5 py-1">
          {tag}
        </span>
      ))}
    </div>
  );
}

// A list page such as /projects/: title, where, first paragraph and a still.
export function EntryList({ entries, base }: { entries: Entry[]; base: string }) {
  return entries.map((entry) => (
    <article key={entry.title} className="mb-12">
      <h2 className="mt-0! mb-1! border-0! pb-0!">
        <Link href={`${base}${entryId(entry)}/`} className="text-link">
          {entry.title}
        </Link>
      </h2>
      <Byline entry={entry} className="mb-2!" />
      <div className="max-w-[75ch] text-sm">
        <Paragraph parts={entry.body[0]} />
      </div>
      {entry.media && <Teaser media={entry.media} />}
    </article>
  ));
}

// An entry's own page, with links to its neighbors in the collection.
export function EntryPage({ entries, slug, base }: { entries: Entry[]; slug: string; base: string }) {
  const index = entries.findIndex((entry) => entryId(entry) === slug);
  const entry = entries[index];

  return (
    <Page title={entry.title}>
      <Byline entry={entry} />
      {entry.media && <EntryMedia media={entry.media} />}
      {entry.body.map((parts, i) => (
        <Paragraph key={i} parts={parts} />
      ))}
      {entry.repo && (
        <a href={entry.repo} target="_blank" rel="noopener noreferrer" className={button}>
          View code on GitHub
        </a>
      )}
      {entry.tags && <Tags tags={entry.tags} />}
      <nav aria-label="More entries" className="mt-10 grid grid-cols-2 font-bold">
        <Pager entry={entries[index - 1]} base={base} label="Previous" className="rounded-l-[4px]" />
        <Pager entry={entries[index + 1]} base={base} label="Next" className="-ml-px rounded-r-[4px]" />
      </nav>
    </Page>
  );
}

function Pager({ entry, base, label, className }: { entry?: Entry; base: string; label: string; className: string }) {
  const shared = `border border-input px-4 py-4 text-center ${className}`;
  if (!entry) return <span className={`${shared} opacity-50`} aria-hidden="true">{label}</span>;
  return (
    <Link href={`${base}${entryId(entry)}/`} aria-label={`${label}: ${entry.title}`} className={`${shared} hover:text-link`}>
      {label}
    </Link>
  );
}
