"use client";

import Image from "next/image";
import { useState } from "react";
import type { Dish } from "@/data/dishes";

// Minimal stone-colored blur placeholder (tiny base64)
const BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBEQACEQADAP/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAQUA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQECEQA/AB//2Q==";

type DishCardImageProps = { dish: Pick<Dish, "image" | "name"> };

export function DishCardImage({ dish }: DishCardImageProps) {
  const [hasError, setHasError] = useState(false);
  const showPlaceholder = !dish.image || hasError;

  if (showPlaceholder) {
    return (
      <div className="flex h-full w-full items-center justify-center p-4">
        <span
          className="text-center font-serif text-lg font-medium text-stone-500 dark:text-stone-400"
          aria-hidden
        >
          {dish.name}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={dish.image!}
      alt={dish.name}
      fill
      className="object-cover"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      placeholder="blur"
      blurDataURL={BLUR_DATA_URL}
      unoptimized
      onError={() => setHasError(true)}
    />
  );
}
