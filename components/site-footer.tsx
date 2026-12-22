import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { author, links } from "@/lib/site";

const social = "inline-flex items-center gap-1.5 py-1 font-bold hover:underline";

// Pinned to the bottom of the window from 769px up, as in the template.
export function SiteFooter() {
  const built = new Date().toISOString().slice(0, 10);

  return (
    <footer className="intro z-10 mt-12 border-t border-footer-border bg-footer text-muted-foreground [animation-delay:450ms] min-[769px]:fixed min-[769px]:inset-x-0 min-[769px]:bottom-0 min-[769px]:mt-0">
      <div className="mx-auto max-w-[1280px] px-4 py-3">
        <ul className="flex flex-wrap items-center gap-x-4 text-xs uppercase">
          <li className="font-bold">Follow:</li>
          <li>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className={social}>
              <GitHubIcon className="size-3.5" />
              GitHub
            </a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={social}>
              <LinkedInIcon className="size-3.5" />
              LinkedIn
            </a>
          </li>
        </ul>
        <p className="text-[0.6875rem]">
          © {built.slice(0, 4)} {author.name}. Built with Next.js, styled after{" "}
          <a href="https://github.com/academicpages/academicpages.github.io" className="hover:underline">
            AcademicPages
          </a>
          , a fork of{" "}
          <a href="https://mademistakes.com/work/minimal-mistakes-jekyll-theme/" className="hover:underline">
            Minimal Mistakes
          </a>
          .
          <br />
          Site last updated {built},{" "}
          <Link href="/sitemap/" className="uppercase hover:underline">
            Sitemap
          </Link>
        </p>
      </div>
    </footer>
  );
}
