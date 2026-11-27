import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductGrid } from "@/components/ProductCard";
import { PageTitle } from "@/components/Layout";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { brands, categories, formatPrice, getCategory, products } from "@/lib/products";
import { filterProducts, type Sort } from "@/lib/filter";
import { cn } from "@/lib/utils";

type S = { q?: string | undefined; cat?: string | undefined; sort?: Sort | undefined };

export const Route = createFileRoute("/catalog")({
  validateSearch: (s: Record<string, unknown>): S => ({
    ...(typeof s["q"] === "string" && s["q"] ? { q: s["q"] } : {}),
    ...(typeof s["cat"] === "string" && s["cat"] ? { cat: s["cat"] } : {}),
    ...(typeof s["sort"] === "string" ? { sort: s["sort"] as Sort } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Каталог техники — RIVEX" },
      { name: "description", content: "Смартфоны, ноутбуки, ПК, мониторы, наушники и телевизоры с фильтрами и сравнением." },
      { property: "og:title", content: "Каталог техники — RIVEX" },
      { property: "og:description", content: "80+ устройств ведущих брендов по лучшим ценам." },
    ],
  }),
  component: Catalog,
});

const maxPrice = Math.max(...products.map((p) => p.price));

function Catalog() {
  const { q = "", cat, sort = "popular" } = Route.useSearch();
  const navigate = useNavigate({ from: "/catalog" });
  const [price, setPrice] = useState<[number, number]>([0, maxPrice]);
  const [sel, setSel] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const set = (patch: S) => navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true });

  const items = useMemo(
    () => filterProducts(products, { q, ...(cat ? { cat } : {}), brands: sel, min: price[0], max: price[1], minRating, sort }),
    [q, cat, sel, price, minRating, sort],
  );

  const chip = (active: boolean) => cn("rounded-full border px-4 py-2 text-sm transition", active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface hover:border-primary/50");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <PageTitle title={cat ? getCategory(cat)?.name ?? "Каталог" : "Каталог"} sub="Найдите идеальное устройство: поиск, фильтры и сортировка." />
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        <button className={chip(!cat)} onClick={() => set({ cat: undefined })}>Все</button>
        {categories.map((c) => <button key={c.slug} className={cn(chip(cat === c.slug), "whitespace-nowrap")} onClick={() => set({ cat: c.slug })}>{c.name}</button>)}
      </div>
      <div className="mb-8 flex flex-col gap-3 md:flex-row">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-border bg-surface px-5">
          <Search className="size-4 text-muted-foreground" />
          <input value={q} onChange={(e) => set({ q: e.target.value || undefined })} placeholder="Поиск по названию или бренду" className="h-12 w-full bg-transparent outline-none" />
        </div>
        <select value={sort} onChange={(e) => set({ sort: e.target.value as Sort })} className="h-12 rounded-full border border-border bg-surface px-5 text-sm">
          <option value="popular">По популярности</option>
          <option value="cheap">Сначала дешёвые</option>
          <option value="expensive">Сначала дорогие</option>
          <option value="rating">По рейтингу</option>
          <option value="new">Сначала новинки</option>
        </select>
        <Button variant="glass" className="h-12 lg:hidden" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal />Фильтры</Button>
      </div>
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className={cn("space-y-8 rounded-3xl border border-border bg-card p-6 lg:block lg:self-start lg:sticky lg:top-24", !showFilters && "hidden")}>
          <div>
            <p className="mb-4 font-semibold">Цена</p>
            <Slider min={0} max={maxPrice} step={100000} value={price} onValueChange={(v) => setPrice([v[0] ?? 0, v[1] ?? maxPrice])} />
            <div className="mt-3 flex justify-between text-xs text-muted-foreground"><span>{formatPrice(price[0])}</span><span>{formatPrice(price[1])}</span></div>
          </div>
          <div>
            <p className="mb-3 font-semibold">Рейтинг</p>
            <div className="flex flex-wrap gap-2">
              {[0, 4.5, 4.7, 4.8].map((r) => <button key={r} className={chip(minRating === r)} onClick={() => setMinRating(r)}>{r ? `от ${r}` : "Любой"}</button>)}
            </div>
          </div>
          <div>
            <p className="mb-3 font-semibold">Производитель</p>
            <div className="max-h-72 space-y-2 overflow-y-auto">
              {brands.map((b) => (
                <label key={b} className="flex cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" className="size-4 accent-primary" checked={sel.includes(b)} onChange={() => setSel((s) => (s.includes(b) ? s.filter((x) => x !== b) : [...s, b]))} />
                  {b}
                </label>
              ))}
            </div>
          </div>
          <Button variant="glass" className="w-full" onClick={() => { setSel([]); setMinRating(0); setPrice([0, maxPrice]); }}>Сбросить фильтры</Button>
        </aside>
        <div>
          <p className="mb-4 text-sm text-muted-foreground">Найдено товаров: {items.length}</p>
          {items.length ? <ProductGrid items={items} /> : <p className="rounded-3xl border border-border bg-card p-12 text-center text-muted-foreground">По вашему запросу ничего не найдено. Попробуйте изменить фильтры.</p>}
        </div>
      </div>
    </div>
  );
}
