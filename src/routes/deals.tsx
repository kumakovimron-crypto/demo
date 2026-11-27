import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/Layout";
import { ProductGrid } from "@/components/ProductCard";
import { products } from "@/lib/products";

export const Route = createFileRoute("/deals")({
  head: () => ({ meta: [{ title: "Скидки и акции — RIVEX" }, { name: "description", content: "Техника со скидкой до 20% в RIVEX." }, { property: "og:title", content: "Скидки и акции — RIVEX" }, { property: "og:description", content: "Лучшие цены сезона на технику." }] }),
  component: () => (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <PageTitle title="Скидки" sub="Успейте купить технику по специальным ценам." />
      <ProductGrid items={products.filter((p) => p.oldPrice)} />
    </div>
  ),
});
