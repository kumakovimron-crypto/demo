import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Heart, Scale, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid, Stars } from "@/components/ProductCard";
import { formatPrice, getCategory, getProduct, products } from "@/lib/products";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const p = getProduct(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — купить в RIVEX` },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: `${loaderData.name} — RIVEX` },
          { property: "og:description", content: loaderData.description },
        ]
      : [{ title: "Товар не найден — RIVEX" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Товар не найден</h1>
      <Button asChild variant="hero" className="mt-6"><Link to="/catalog">В каталог</Link></Button>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const { addToCart, toggleFavorite, toggleCompare, favorites, compare } = useStore();
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link to="/catalog" className="hover:text-foreground">Каталог</Link> /{" "}
        <Link to="/catalog" search={{ cat: p.category }} className="hover:text-foreground">{getCategory(p.category)?.name}</Link>
      </nav>
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[2rem] border border-border bg-surface animate-rise">
          <img src={p.image} alt={p.name} className="aspect-square w-full object-cover" />
        </div>
        <div className="animate-rise">
          <p className="text-sm uppercase tracking-widest text-primary">{p.brand}</p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">{p.name}</h1>
          <div className="mt-4"><Stars value={p.rating} reviews={p.reviews} /></div>
          <p className="mt-6 text-muted-foreground">{p.description}</p>
          <div className="mt-8">
            {p.oldPrice && <p className="text-muted-foreground line-through">{formatPrice(p.oldPrice)}</p>}
            <p className="text-4xl font-bold">{formatPrice(p.price)}</p>
            <p className="mt-1 text-sm text-muted-foreground">или от {formatPrice(Math.round(p.price / 12 / 1000) * 1000)} / мес в рассрочку</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="hero" size="xl" onClick={() => addToCart(p.id)}><ShoppingBag />В корзину</Button>
            <Button variant="glass" size="xl" onClick={() => toggleFavorite(p.id)}><Heart className={favorites.includes(p.id) ? "fill-current text-destructive" : ""} />{favorites.includes(p.id) ? "В избранном" : "В избранное"}</Button>
            <Button variant="glass" size="xl" onClick={() => toggleCompare(p.id)}><Scale />{compare.includes(p.id) ? "В сравнении" : "Сравнить"}</Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-sm"><Truck className="size-5 text-primary" />Доставка по Ташкенту за 24 часа</div>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-sm"><ShieldCheck className="size-5 text-primary" />Официальная гарантия 12 месяцев</div>
          </div>
          <h2 className="mb-4 mt-10 text-xl font-bold">Характеристики</h2>
          <dl className="divide-y divide-border rounded-2xl border border-border bg-card">
            {Object.entries(p.specs).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 px-5 py-3 text-sm"><dt className="text-muted-foreground">{k}</dt><dd className="text-right font-medium">{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>
      <h2 className="mb-8 mt-24 text-2xl font-bold">Похожие товары</h2>
      <ProductGrid items={related} />
    </div>
  );
}
