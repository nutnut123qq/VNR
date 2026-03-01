import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-serif text-sm font-medium text-foreground">
              {site.name}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Ẩm thực thời bao cấp — ký ức và văn hoá
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <Link href="#mon-noi-bat" className="hover:text-foreground">
              Món ăn
            </Link>
            <Link href="#ve-bao-cap" className="hover:text-foreground">
              Về thời bao cấp
            </Link>
          </nav>
        </div>
        <p className="mt-6 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
