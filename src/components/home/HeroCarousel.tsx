"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { dishes } from "@/data/dishes";

const SLIDES = dishes.slice(0, 4);
const INTERVAL_MS = 5000;

function ChevronLeft() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  const goPrev = () => setCurrentIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setCurrentIndex((i) => (i + 1) % SLIDES.length);

  return (
    <>
      {SLIDES.map((dish, index) => (
        <div
          key={dish.id}
          className="absolute inset-0 transition-opacity duration-500"
          style={{ opacity: index === currentIndex ? 1 : 0 }}
          aria-hidden={index !== currentIndex}
        >
          {dish.image ? (
            <Image
              src={dish.image}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
              unoptimized
            />
          ) : (
            <div
              className="absolute inset-0 bg-gradient-to-b from-stone-700 via-stone-600 to-stone-700"
              aria-hidden
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-800/60 to-stone-900/80"
            aria-hidden
          />
        </div>
      ))}

      <button
        type="button"
        onClick={goPrev}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Slide trước"
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        onClick={goNext}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Slide sau"
      >
        <ChevronRight />
      </button>

      <div
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2"
        role="tablist"
        aria-label="Chọn slide"
      >
        {SLIDES.map((_, index) => (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={index === currentIndex}
            aria-label={`Slide ${index + 1}`}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 w-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 ${
              index === currentIndex ? "bg-white" : "bg-white/40 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </>
  );
}
