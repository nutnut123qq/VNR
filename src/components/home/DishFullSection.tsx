"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RecipeSection } from "@/components/dishes/RecipeSection";
import type { Dish } from "@/data/dishes";

type DishFullSectionProps = {
  dish: Dish;
  priority?: boolean;
};

export function DishFullSection({ dish, priority = false }: DishFullSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [detailInView, setDetailInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = detailRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setDetailInView(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToDetail = () => {
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const hasDetail = dish.story || dish.recipe;

  return (
    <section
      id={dish.slug}
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden scroll-margin-section"
    >
      <div className="absolute inset-0">
        {dish.image ? (
          <Image
            src={dish.image}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority={priority}
            unoptimized
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-b from-stone-700 via-stone-600 to-stone-700"
            aria-hidden
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60"
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
        <div
          className={`transition-all duration-700 ease-out ${
            isInView
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <h2 className="font-serif text-4xl font-semibold tracking-tight text-white drop-shadow-md md:text-5xl [text-shadow:0_2px_12px_rgba(0,0,0,0.4)]">
            {dish.name}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-stone-200 [text-shadow:0_1px_4px_rgba(0,0,0,0.3)]">
            {dish.shortDescription}
          </p>
          {dish.origin ? (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone-300 [text-shadow:0_1px_4px_rgba(0,0,0,0.3)]">
              {dish.origin}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {hasDetail ? (
              <Button
                type="button"
                size="lg"
                onClick={scrollToDetail}
                className="bg-[var(--accent-warm)] text-[var(--accent-warm-foreground)] shadow-lg hover:bg-[var(--accent-warm)]/90"
              >
                Câu chuyện & công thức
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      {(dish.story || dish.recipe) && (
        <div
          ref={detailRef}
          id={`${dish.slug}-detail`}
          className="relative z-10 border-t border-stone-700/50 bg-gradient-to-b from-stone-50/95 to-background px-4 py-12 backdrop-blur-sm dark:from-stone-950/95 dark:to-background md:px-8"
        >
          <div className="container mx-auto max-w-5xl">
            <div className="grid gap-10 md:grid-cols-2 md:gap-12">
              {dish.story && (
                <div
                  className={`transition-all duration-700 ease-out ${
                    detailInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                  style={{ transitionDelay: "0ms" }}
                >
                  <div className="border-l-4 border-[var(--accent-warm)] bg-card pl-6 pr-4 py-5 rounded-r-lg shadow-sm dark:bg-card/80">
                    <h3 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
                      Câu chuyện
                    </h3>
                    <div
                      className="mt-3 h-0.5 w-14 rounded-full bg-[var(--accent-warm)]"
                      aria-hidden
                    />
                    <p className="mt-4 max-w-prose leading-relaxed text-muted-foreground">
                      {dish.story}
                    </p>
                  </div>
                </div>
              )}
              {dish.recipe && (
                <div
                  className={`transition-all duration-700 ease-out ${
                    detailInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                  style={{ transitionDelay: "150ms" }}
                >
                  <div className="text-foreground">
                    <RecipeSection dish={dish} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
