import type { Metadata } from "next";
import { button } from "@/components/entry";
import { Page } from "@/components/page";
import { asset, author } from "@/lib/site";

export const metadata: Metadata = { title: "Resume" };

// To update the resume, replace this file in /public.
const file = asset("/GomezMorales_Resume.pdf");

// Phone browsers can't show a PDF inside a page, so they get only the button.
export default function ResumePage() {
  return (
    <Page title="Resume" archive>
      <a href={file} target="_blank" rel="noopener noreferrer" className={button}>
        Open PDF
      </a>
      <iframe
        src={`${file}#navpanes=0&view=FitH`}
        title={`${author.name}'s resume`}
        loading="lazy"
        className="mt-6 hidden aspect-[8.5/11.6] w-full rounded-[4px] border border-input md:block"
      />
    </Page>
  );
}
