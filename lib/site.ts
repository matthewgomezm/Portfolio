// GitHub Pages serves the site from /<repo-name>. next.config.ts reads this too,
// so the base path only lives in one place.
export const BASE_PATH = "/Portfolio";

// Files in /public are not rewritten by basePath, so prefix them here.
export function asset(path: string) {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

export const links = {
  github: "https://github.com/matthewgomezm",
  linkedin: "https://www.linkedin.com/in/mgomezmorales",
  formspree: "https://formspree.io/f/mnjgbepe",
};

// The site code from GoatCounter (the first part of <code>.goatcounter.com, where
// the visitor stats are). Leave it empty to turn counting off.
export const GOATCOUNTER_CODE: string = "matthewgomez";

// The left-hand sidebar.
export const author = {
  name: "Matthew Gomez-Morales",
  avatar: "/portrait.webp",
  bio: "Computer engineering senior",
  location: "Tallahassee, FL",
  employer: "Florida State University",
};

// The top bar, in order. Deleting a line hides the link but keeps the page.
export const navigation = [
  { href: "/experience/", label: "Experience" },
  { href: "/projects/", label: "Portfolio" },
  { href: "/resume/", label: "Resume" },
  { href: "/contact/", label: "Contact" },
];
