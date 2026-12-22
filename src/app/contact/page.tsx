import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Page } from "@/components/page";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send Matthew Gomez-Morales a message.",
};

export default function ContactPage() {
  return (
    <Page title="Contact">
      <p>
        Send a message and I&apos;ll reply by email. You can also find me on{" "}
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
          LinkedIn
        </a>{" "}
        and{" "}
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-link">
          GitHub
        </a>
        .
      </p>
      <ContactForm />
    </Page>
  );
}
