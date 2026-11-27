import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/Layout";
import { ReviewsList } from "@/components/Reviews";

export const Route = createFileRoute("/reviews")({
  head: () => ({ meta: [{ title: "Отзывы покупателей — RIVEX" }, { name: "description", content: "Что говорят покупатели о RIVEX." }, { property: "og:title", content: "Отзывы покупателей — RIVEX" }, { property: "og:description", content: "Реальные впечатления покупателей." }] }),
  component: () => (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <PageTitle title="Отзывы покупателей" sub="Более 10 000 довольных клиентов по всему Узбекистану." />
      <ReviewsList />
    </div>
  ),
});
