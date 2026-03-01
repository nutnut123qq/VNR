import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroCarousel } from "@/components/home/HeroCarousel";

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[420px] overflow-hidden py-24 text-center md:min-h-[480px] md:py-32 scroll-margin-section">
      <div className="absolute inset-0">
        <HeroCarousel />
      </div>
      <div className="relative z-10 animate-fade-in opacity-0 [animation-fill-mode:forwards]">
        <h1 className="font-serif text-5xl font-semibold tracking-tight text-white drop-shadow-md md:text-6xl [text-shadow:0_2px_8px_rgba(0,0,0,0.3)]">
          Hương Vị Bao Cấp
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-stone-200 md:text-lg">
          Ẩm thực thời kỳ bao cấp Việt Nam — ký ức, văn hoá và lịch sử.
        </p>
        <div className="mt-10">
          <Button
            asChild
            size="lg"
            className="bg-[var(--accent-warm)] text-[var(--accent-warm-foreground)] shadow-lg hover:bg-[var(--accent-warm)]/90"
          >
            <Link href="#mon-noi-bat">Xem món ăn</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
