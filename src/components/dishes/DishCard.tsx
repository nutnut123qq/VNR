import Link from "next/link";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DishCardImage } from "@/components/dishes/DishCardImage";
import type { Dish } from "@/data/dishes";

type DishCardProps = { dish: Dish };

export function DishCard({ dish }: DishCardProps) {
  return (
    <Link
      href={`#${dish.slug}`}
      className="block transition-opacity hover:opacity-95"
    >
      <Card className="h-full overflow-hidden border-border shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-accent-warm/30 hover:shadow-lg hover:shadow-stone-300/20 dark:hover:shadow-stone-900/20">
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-gradient-to-br from-stone-200 to-stone-300 dark:from-stone-600 dark:to-stone-700">
          <DishCardImage dish={dish} />
        </div>
        <CardHeader>
          <CardTitle className="font-serif">{dish.name}</CardTitle>
          <CardDescription>{dish.shortDescription}</CardDescription>
        </CardHeader>
        {dish.tags?.length ? (
          <CardFooter className="flex flex-wrap gap-1">
            {dish.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </CardFooter>
        ) : null}
      </Card>
    </Link>
  );
}
