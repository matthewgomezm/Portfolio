"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";
import { author, navigation } from "@/lib/site";
import { cn } from "@/lib/utils";

// The template's gray bar that grows under a link on hover.
const hoverBar =
  "relative before:absolute before:inset-x-0 before:bottom-0 before:h-1 before:scale-x-0 before:bg-border before:transition-transform before:duration-200 hover:before:scale-x-100";

// Fixed top bar. Links that don't fit move into the menu button ("greedy nav").
// The list wraps inside a one-line-high box, so CSS alone hides the overflow;
// the script only finds which links wrapped, to list them in the menu.
export function Masthead() {
  const pathname = usePathname();
  const list = useRef<HTMLUListElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(navigation.length);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const measure = () => {
      const items = [...ul.children].slice(1) as HTMLElement[];
      const firstRow = (ul.children[0] as HTMLElement).offsetTop;
      const wrapped = items.findIndex((item) => item.offsetTop > firstRow);
      setFits(wrapped === -1 ? items.length : wrapped);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(ul);
    if (ul.parentElement) observer.observe(ul.parentElement);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const hidden = navigation.slice(fits);
  const isCurrent = (href: string) => pathname.startsWith(href.slice(0, -1));

  return (
    <header className="intro fixed inset-x-0 top-0 z-20 border-b bg-background [animation-delay:150ms]">
      <nav aria-label="Main" className="mx-auto flex max-w-[1280px] items-start px-4 py-2">
        <ul ref={list} className="flex h-[2.625rem] min-w-0 flex-wrap overflow-hidden">
          <li className="mr-8 whitespace-nowrap">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={cn(
                "block border-b-2 py-2 font-bold -outline-offset-2",
                pathname === "/" ? "border-foreground" : cn("border-transparent", hoverBar)
              )}
            >
              {author.name}
            </Link>
          </li>
          {navigation.map(({ href, label }, i) => (
            <li key={href} className={cn("mx-4 whitespace-nowrap", i >= fits && "invisible")}>
              <Link
                href={href}
                aria-current={isCurrent(href) ? "page" : undefined}
                className={cn(
                  "block border-b-2 py-2 -outline-offset-2",
                  isCurrent(href) ? "border-foreground font-bold" : cn("border-transparent", hoverBar)
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <ThemeToggle />

        {hidden.length > 0 && (
          <div ref={menu} className="relative ml-auto">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="more-links"
              aria-label="Menu"
              onClick={() => setOpen(!open)}
              className="grid size-10 cursor-pointer place-items-center"
            >
              <span aria-hidden="true" className="grid w-7 gap-1 *:col-start-1 *:h-1 *:bg-foreground *:transition-transform *:duration-300">
                <span className={cn(open && "translate-y-2 rotate-45")} />
                <span className={cn(open && "scale-x-0")} />
                <span className={cn(open && "-translate-y-2 -rotate-45")} />
              </span>
            </button>
            <ul
              id="more-links"
              hidden={!open}
              className="absolute top-full right-0 mt-3 min-w-44 rounded-[4px] border bg-background p-1 shadow-[0_0_10px_rgba(0,0,0,0.25)]"
            >
              {hidden.map(({ href, label }) => (
                <li key={href} className="border-b last:border-b-0">
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={isCurrent(href) ? "page" : undefined}
                    className={cn("block px-5 py-2.5 whitespace-nowrap hover:bg-secondary", isCurrent(href) && "font-bold")}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

// Both icons are rendered and CSS shows the one for the current theme, so the
// static HTML is right before React loads.
function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      className="ml-2 grid size-10 shrink-0 cursor-pointer place-items-center"
    >
      <SunIcon className="size-4 dark:hidden" />
      <MoonIcon className="hidden size-4 dark:block" />
    </button>
  );
}
