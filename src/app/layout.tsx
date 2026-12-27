import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthorProfile } from "@/components/author-profile";
import { Masthead } from "@/components/masthead";
import { SiteFooter } from "@/components/site-footer";
import { VisitCounter } from "@/components/visit-counter";

export const metadata: Metadata = {
  title: {
    default: "Matthew Gomez-Morales",
    template: "%s - Matthew Gomez-Morales",
  },
  description: "Computer Engineering student at Florida State University.",
  appleWebApp: {
    title: "Matt's Portfolio",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// Runs before the first paint: the saved choice, else the visitor's OS setting.
const setTheme = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth scroll-pt-[70px]" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setTheme }} />
      </head>
      <body className="flex min-h-dvh flex-col pt-[70px] min-[769px]:pb-36">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[4px] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Masthead />
        <div className="mx-auto grid w-full max-w-[1280px] flex-1 content-start gap-8 px-4 pt-4 side:grid-cols-[minmax(0,16.95fr)_minmax(0,78.8fr)] side:gap-x-[4.24%] side:pt-8">
          <AuthorProfile />
          <main id="main" className="intro min-w-0 [animation-delay:350ms]">
            {children}
          </main>
        </div>
        <SiteFooter />
        <VisitCounter />
      </body>
    </html>
  );
}
