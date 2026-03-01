import Link from "next/link";
import { site } from "@/data/site";

export function Header() {
  return (
    <header className="border-b border-border bg-background/95 shadow-sm">
      <div className="container mx-auto flex h-12 max-w-6xl items-center px-4 md:h-14">
        <Link
          href="#hero"
          className="font-serif text-lg font-semibold text-foreground no-underline hover:opacity-90"
        >
          {site.name}
        </Link>
      </div>
    </header>
  );
}
