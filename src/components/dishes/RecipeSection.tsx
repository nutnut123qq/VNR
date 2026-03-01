import type { Dish } from "@/data/dishes";
import { Badge } from "@/components/ui/badge";

type RecipeSectionProps = { dish: Dish };

export function RecipeSection({ dish }: RecipeSectionProps) {
  const recipe = dish.recipe;
  if (!recipe) return null;

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
          Công thức
        </h2>
        <div
          className="mt-3 h-0.5 w-14 rounded-full bg-[var(--accent-warm)]"
          aria-hidden
        />
      </div>

      {recipe.ingredients.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Nguyên liệu
          </h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {recipe.ingredients.map((item, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="rounded-md px-3 py-1 text-sm font-normal"
              >
                {item}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {recipe.steps.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">
            Cách làm
          </h3>
          <div className="relative mt-4">
            <div className="flex flex-col">
              {recipe.steps.map((step, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[2.5rem_1fr] items-center gap-4 pb-8 last:pb-0"
                >
                  <div className="flex justify-center">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-warm)] font-serif text-sm font-semibold text-[var(--accent-warm-foreground)] ring-4 ring-background dark:ring-background"
                      aria-hidden
                    >
                      {i + 1}
                    </div>
                  </div>
                  <div className="min-w-0 overflow-visible rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm leading-relaxed text-foreground">
                    {step}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
