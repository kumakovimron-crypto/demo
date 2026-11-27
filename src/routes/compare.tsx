import { createFileRoute, Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { PageTitle } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Stars } from "@/components/ProductCard";
import { formatPrice, products } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Empty } from "@/components/Empty";

export const Route = createFileRoute("/compare")({
  head: () => ({ meta: [{ title: "Сравнение товаров — RIVEX" }, { name: "description", content: "Сравните устройства по цене и характеристикам." }, { property: "og:title", content: "Сравнение товаров — RIVEX" }, { property: "og:description", content: "Сравнение характеристик устройств." }] }),
  component: Compare,
});

function Compare() {
  const { compare, toggleCompare, addToCart } = useStore();
  const items = products.filter((p) => compare.includes(p.id));
  const keys = [...new Set(items.flatMap((p) => Object.keys(p.specs)))];
  const minPrice = Math.min(...items.map((p) => p.price));
  const maxRating = Math.max(...items.map((p) => p.rating));
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <PageTitle title="Сравнение" sub="Сравнивайте до 4 устройств. Лучшие значения выделены синим." />
      {!items.length ? <Empty text="Добавьте товары к сравнению значком весов на карточке" /> : (
        <div className="overflow-x-auto rounded-3xl border border-border bg-card">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr>
                <th className="w-40 p-4" />
                {items.map((p) => (
                  <th key={p.id} className="p-4 text-left align-top font-normal">
                    <div className="relative">
                      <button aria-label="Убрать" onClick={() => toggleCompare(p.id)} className="absolute right-0 top-0 grid size-8 place-items-center rounded-full bg-background/70"><X className="size-4" /></button>
                      <img src={p.image} alt={p.name} className="mb-3 aspect-square w-full max-w-40 rounded-2xl object-cover" />
                      <Link to="/product/$id" params={{ id: p.id }} className="font-semibold hover:text-primary">{p.name}</Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr><td className="p-4 text-muted-foreground">Цена</td>{items.map((p) => <td key={p.id} className={`p-4 font-bold ${p.price === minPrice ? "text-primary" : ""}`}>{formatPrice(p.price)}</td>)}</tr>
              <tr><td className="p-4 text-muted-foreground">Рейтинг</td>{items.map((p) => <td key={p.id} className={`p-4 ${p.rating === maxRating ? "text-primary" : ""}`}><Stars value={p.rating} reviews={p.reviews} /></td>)}</tr>
              {keys.map((k) => <tr key={k}><td className="p-4 text-muted-foreground">{k}</td>{items.map((p) => <td key={p.id} className="p-4">{p.specs[k] ?? "—"}</td>)}</tr>)}
              <tr><td />{items.map((p) => <td key={p.id} className="p-4"><Button variant="hero" size="sm" onClick={() => addToCart(p.id)}>В корзину</Button></td>)}</tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
