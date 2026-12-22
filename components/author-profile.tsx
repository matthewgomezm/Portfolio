"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EnvelopeIcon, GitHubIcon, InstitutionIcon, LinkedInIcon, LocationIcon } from "@/components/icons";
import { asset, author, links } from "@/lib/site";
import { cn } from "@/lib/utils";

const row = "flex items-center gap-3 py-1";
const icon = "size-3.5 shrink-0";

// The sidebar. Below the `side` breakpoint it becomes a compact row, with the
// links behind a "Follow" button.
export function AuthorProfile() {
  const [open, setOpen] = useState(false);

  return (
    <aside
      aria-label="About the author"
      className="relative z-10 flex items-start gap-4 text-xs side:sticky side:top-[70px] side:block side:max-h-[calc(100dvh-70px)] side:self-start side:overflow-y-auto side:pb-28"
    >
      <Image
        src={asset(author.avatar)}
        alt={`Portrait of ${author.name}`}
        width={720}
        height={720}
        sizes="175px"
        loading="eager"
        fetchPriority="high"
        className="size-12 shrink-0 rounded-full object-cover side:h-auto side:w-full side:max-w-[175px] side:border side:p-[5px]"
      />

      <div className="min-w-0 flex-1">
        <p className="text-base leading-tight font-bold side:my-2.5">{author.name}</p>
        <p className="mt-1 side:mt-2.5 side:mb-5">{author.bio}</p>
      </div>

      <div className="relative shrink-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="author-links"
          onClick={() => setOpen(!open)}
          className="min-h-10 cursor-pointer rounded-[4px] border border-input px-4 font-bold side:hidden"
        >
          Follow
        </button>
        <ul
          id="author-links"
          className={cn(
            "absolute right-0 mt-2 min-w-48 rounded-[4px] border bg-background p-2.5 shadow-[0_0_10px_rgba(0,0,0,0.25)] side:static side:mt-0 side:block side:min-w-0 side:border-0 side:p-0 side:shadow-none",
            !open && "hidden"
          )}
        >
          <li className={row}>
            <LocationIcon className={icon} />
            {author.location}
          </li>
          <li className={row}>
            <InstitutionIcon className={icon} />
            {author.employer}
          </li>
          <li>
            <Link href="/contact/" className={cn(row, "hover:underline")}>
              <EnvelopeIcon className={icon} />
              Contact
            </Link>
          </li>
          <li>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className={cn(row, "hover:underline")}>
              <GitHubIcon className={icon} />
              GitHub
            </a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={cn(row, "hover:underline")}>
              <LinkedInIcon className={cn(icon, "text-[#007bb6] dark:text-inherit")} />
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
