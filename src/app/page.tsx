import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { DishFullSection } from "@/components/home/DishFullSection";
import { DishCard } from "@/components/dishes/DishCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { dishes } from "@/data/dishes";
import { veBaoCapContent } from "@/data/ve-bao-cap";

export default function Home() {
  const featuredDishes = dishes.slice(0, 4);

  return (
    <main>
      <HeroSection />
      {featuredDishes.map((dish, i) => (
        <DishFullSection
          key={dish.id}
          dish={dish}
          priority={i === 0}
        />
      ))}
      <section id="mon-noi-bat" className="scroll-margin-section bg-muted/30 py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <h2 className="font-serif text-2xl font-semibold tracking-tight md:text-3xl">
              Món nổi bật
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Những món ăn gắn với ký ức tem phiếu — đơn giản, no lòng và đầy hoài niệm.
            </p>
            <div
              className="mt-3 h-0.5 w-14 rounded-full bg-[var(--accent-warm)]"
              aria-hidden
            />
          </div>
          <Separator className="mb-8" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dishes.map((dish, i) => (
              <div
                key={dish.id}
                className="animate-fade-in opacity-0"
                style={{ animationDelay: `${i * 75}ms` }}
              >
                <DishCard dish={dish} />
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button
              asChild
              className="bg-[var(--accent-warm)] text-[var(--accent-warm-foreground)] shadow-md hover:bg-[var(--accent-warm)]/90 hover:shadow-lg"
            >
              <Link href="#mon-noi-bat">Xem tất cả món ăn →</Link>
            </Button>
          </div>
        </div>
      </section>
      <section id="ve-bao-cap" className="scroll-margin-section border-t border-border bg-background py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="font-serif text-2xl font-semibold tracking-tight md:text-3xl">
            Về thời bao cấp
          </h2>
          <p className="mt-2 text-muted-foreground">
            Bối cảnh lịch sử và ý nghĩa ẩm thực thời bao cấp Việt Nam.
          </p>
          <div className="mt-8 space-y-6">
            {veBaoCapContent.intro.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
