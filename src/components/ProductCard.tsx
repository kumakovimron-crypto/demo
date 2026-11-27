import { Link } from "@tanstack/react-router";
import { Heart, Scale, ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Stars({ value, reviews }: { value: number; reviews?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm">
      <Star className="size-4 fill-star text-star" />
      <span className="font-semibold">{value.toFixed(1)}</span>
      {reviews !== undefined && <span className="text-muted-foreground">({reviews})</span>}
    </span>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { addToCart, toggleFavorite, toggleCompare, favorites, compare } = useStore();
  const fav = favorites.includes(p.id);
  const cmp = compare.includes(p.id);
  const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow">
      <div className="absolute left-3 top-3 z-10 flex gap-1.5">
        {p.isNew && <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">Новинка</span>}
        {off > 0 && <span className="rounded-full bg-destructive px-2.5 py-1 text-[11px] font-semibold text-destructive-foreground">−{off}%</span>}
        {p.isHit && !p.isNew && <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold">Хит</span>}
      </div>
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-1.5">
        <button onClick={() => toggleFavorite(p.id)} aria-label="В избранное" className={cn("grid size-9 place-items-center rounded-full bg-background/70 backdrop-blur transition hover:bg-background", fav && "text-destructive")}>
          <Heart className={cn("size-4", fav && "fill-current")} />
        </button>
        <button onClick={() => toggleCompare(p.id)} aria-label="Сравнить" className={cn("grid size-9 place-items-center rounded-full bg-background/70 backdrop-blur transition hover:bg-background", cmp && "text-primary")}>
          <Scale className="size-4" />
        </button>
      </div>
      <Link to="/product/$id" params={{ id: p.id }} className="block aspect-square overflow-hidden bg-surface">
        <img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-110" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="uppercase tracking-wider">{p.brand}</span>
          <Stars value={p.rating} reviews={p.reviews} />
        </div>
        <Link to="/product/$id" params={{ id: p.id }} className="line-clamp-2 font-semibold leading-snug hover:text-primary">{p.name}</Link>
        <p className="line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
        <div className="mt-auto pt-3">
          {p.oldPrice && <p className="text-sm text-muted-foreground line-through">{formatPrice(p.oldPrice)}</p>}
          <p className="text-lg font-bold">{formatPrice(p.price)}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="glass" size="sm" className="flex-1"><Link to="/product/$id" params={{ id: p.id }}>Подробнее</Link></Button>
          <Button variant="hero" size="sm" className="flex-1" onClick={() => addToCart(p.id)}><ShoppingBag />В корзину</Button>
        </div>
      </div>
    </div>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((p) => <ProductCard key={p.id} p={p} />)}
    </div>
  );
}
