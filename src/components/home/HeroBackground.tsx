"use client";

import Image from "next/image";
import { useState } from "react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1551754659-c09722dd121a?w=1920&q=80";

export function HeroBackground() {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <div
        className="absolute inset-0 bg-gradient-to-b from-stone-700 via-stone-600 to-stone-700"
        aria-hidden
      />
    );
  }

  return (
    <>
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        className="object-cover"
        priority
        sizes="100vw"
        onError={() => setImageFailed(true)}
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-800/60 to-stone-900/80"
        aria-hidden
      />
    </>
  );
}
