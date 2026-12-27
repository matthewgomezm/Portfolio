"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { GOATCOUNTER_CODE } from "@/lib/site";

type Hit = { path: string; title?: string; referrer?: string; event?: boolean };

declare global {
  interface Window {
    goatcounter?: { count?: (hit: Hit) => void };
  }
}

// GoatCounter counts a page once per person every 8 hours, so its total is page
// visits, not people. The "visitor" event is sent from whichever page someone
// lands on, and so its row in the stats is the number of people.
function countLanding() {
  window.goatcounter?.count?.({ path: window.location.pathname });
  window.goatcounter?.count?.({ path: "visitor", title: "Visitors", event: true });
}

// Counts visits with GoatCounter: no cookies and nothing shown on the page. Its
// script skips localhost. To leave your own browser out, open the live site with
// #toggle-goatcounter at the end of the address and reload.
export function VisitCounter() {
  const pathname = usePathname();
  const counted = useRef(pathname);

  // Links inside the site don't reload the page, so count those here. The
  // referrer is blank because the browser keeps reporting the outside site
  // (e.g. LinkedIn) that led to the first page.
  useEffect(() => {
    if (counted.current === pathname) return;
    counted.current = pathname;
    window.goatcounter?.count?.({ path: window.location.pathname, referrer: "" });
  }, [pathname]);

  if (!GOATCOUNTER_CODE) return null;

  return (
    <Script
      src="https://gc.zgo.at/count.v5.js"
      integrity="sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ"
      crossOrigin="anonymous"
      data-goatcounter={`https://${GOATCOUNTER_CODE}.goatcounter.com/count`}
      data-goatcounter-settings='{"no_onload":true}'
      onLoad={() => {
        // A tab opened in the background counts once it is looked at.
        if (document.visibilityState === "visible") return countLanding();
        document.addEventListener("visibilitychange", countLanding, { once: true });
      }}
    />
  );
}
