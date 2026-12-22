import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/page";
import { entryId, experience, projects, type Entry } from "@/lib/content";
import { navigation } from "@/lib/site";

export const metadata: Metadata = { title: "Sitemap" };

const children: Record<string, Entry[]> = { "/experience/": experience, "/projects/": projects };

export default function SitemapPage() {
  return (
    <Page title="Sitemap" archive>
      <ul>
        <li>
          <Link href="/" className="text-link">
            About me
          </Link>
        </li>
        {navigation.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="text-link">
              {label}
            </Link>
            {children[href] && (
              <ul>
                {children[href].map((entry) => (
                  <li key={entry.title}>
                    <Link href={`${href}${entryId(entry)}/`} className="text-link">
                      {entry.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </Page>
  );
}
