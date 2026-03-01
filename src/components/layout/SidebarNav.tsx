"use client";

import { useEffect, useState } from "react";
import { sections, type SectionId } from "@/data/sections";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

function IconHome({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function IconFood({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
      <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      <line x1="6" y1="1" x2="6" y2="4" />
      <line x1="10" y1="1" x2="10" y2="4" />
      <line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  );
}

function IconGrid({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  );
}

function IconBook({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="16" y2="10" />
    </svg>
  );
}

function SectionIcon({ icon, className }: { icon: string; className?: string }) {
  switch (icon) {
    case "home":
      return <IconHome className={className} />;
    case "food":
      return <IconFood className={className} />;
    case "grid":
      return <IconGrid className={className} />;
    case "book":
      return <IconBook className={className} />;
    default:
      return <IconFood className={className} />;
  }
}

export function SidebarNav() {
  const [activeId, setActiveId] = useState<SectionId | null>("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.getAttribute("id") as SectionId | null;
          if (id && sections.some((s) => s.id === id)) {
            setActiveId(id);
            break;
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className={cn(
        "group/sidebar fixed left-0 top-0 z-50 flex h-full w-16 flex-col border-r border-border bg-background/95 shadow-sm transition-[width] duration-200 ease-out hover:w-58",
        "overflow-hidden"
      )}
      aria-label="Điều hướng chính"
    >
      <div className="flex min-h-14 shrink-0 items-center gap-3 px-4">
        <a
          href="#hero"
          className="font-serif text-lg font-semibold text-foreground no-underline"
          aria-label={site.name}
        >
          <span className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[var(--accent-warm)] text-[var(--accent-warm-foreground)]">
              H
            </span>
            <span className="whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100">
              {site.name}
            </span>
          </span>
        </a>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 px-3 py-4">
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors",
                "hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                isActive
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
              aria-current={isActive ? "true" : undefined}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center text-muted-foreground [a[aria-current=true]_&]:text-foreground">
                <SectionIcon icon={section.icon} />
              </span>
              <span className="whitespace-nowrap opacity-0 transition-opacity duration-200 group-hover/sidebar:opacity-100">
                {section.label}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
