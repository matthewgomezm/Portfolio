"use client";

import { useState } from "react";
import { button } from "@/components/entry";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { links } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const field = "rounded-[4px] bg-background md:text-base";

// Posts to Formspree in the background so visitors stay on the page. Without
// JavaScript the form still submits normally via action/method.
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(links.formspree, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[4px] bg-secondary p-6">
        <p className="mb-2! text-xl font-bold">Message sent</p>
        <p>
          Thanks for reaching out. I&apos;ll reply to the email you gave.
        </p>
        <button type="button" className="text-link cursor-pointer" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      action={links.formspree}
      method="POST"
      onSubmit={handleSubmit}
      className="flex flex-col items-start gap-6 rounded-[4px] bg-secondary p-4 *:w-full sm:p-6"
    >
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" autoComplete="name" required className={`${field} h-11`} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required className={`${field} h-11`} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" required className={`${field} min-h-36`} />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          The message didn&apos;t go through. Check your connection and try again, or message me on
          LinkedIn.
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className={`${button} w-fit!`}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
