import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/Layout";
import { ProductGrid } from "@/components/ProductCard";
import { products } from "@/lib/products";
import { useStore } from "@/lib/store";
import { Empty } from "@/components/Empty";

export const Route = createFileRoute("/favorites")({
  head: () => ({ meta: [{ title: "Избранное — RIVEX" }, { name: "description", content: "Товары, которые вам понравились." }, { property: "og:title", content: "Избранное — RIVEX" }, { property: "og:description", content: "Ваши избранные товары в RIVEX." }] }),
  component: () => {
    const { favorites } = useStore();
    const items = products.filter((p) => favorites.includes(p.id));
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <PageTitle title="Избранное" />
        {items.length ? <ProductGrid items={items} /> : <Empty text="Добавляйте товары в избранное, нажимая на сердечко" />}
      </div>
    );
  },
});
