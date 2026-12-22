import { cn } from "@/lib/utils";

// The content column beside the sidebar. `archive` pages (lists) use its full
// width; single pages keep the template's empty margin on the right.
export function Page({
  title,
  archive = false,
  children,
}: {
  title: string;
  archive?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("prose-page", !archive && "side:pr-[20%]")}>
      <h1 className={cn("text-[1.563rem] leading-none text-balance", archive ? "mb-[1.25em]" : "mb-[0.5em]")}>{title}</h1>
      {children}
    </div>
  );
}
