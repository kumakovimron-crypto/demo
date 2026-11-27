import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "О магазине — RIVEX" }, { name: "description", content: "RIVEX — магазин современной электроники в Узбекистане." }, { property: "og:title", content: "О магазине — RIVEX" }, { property: "og:description", content: "История и ценности RIVEX." }] }),
  component: () => (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <PageTitle title="О магазине RIVEX" sub="Мы делаем современные технологии доступными каждому в Узбекистане." />
      <div className="grid gap-5 md:grid-cols-3">
        {[["10 000+", "довольных покупателей"], ["80+", "моделей в наличии"], ["24 ч", "доставка по Ташкенту"]].map(([n, t]) => (
          <div key={t} className="rounded-3xl border border-border bg-card p-8"><p className="font-display text-4xl font-bold text-primary">{n}</p><p className="mt-2 text-muted-foreground">{t}</p></div>
        ))}
      </div>
      <div className="mt-12 space-y-4 text-lg leading-relaxed text-muted-foreground">
        <p>RIVEX — магазин электроники, где собраны лучшие устройства от Apple, Samsung, Xiaomi, ASUS, Lenovo, Sony, JBL, Logitech и других мировых брендов.</p>
        <p>Мы продаём только оригинальную технику с официальной гарантией, помогаем выбрать устройство и доставляем заказы быстро и бережно.</p>
      </div>
    </div>
  ),
});
