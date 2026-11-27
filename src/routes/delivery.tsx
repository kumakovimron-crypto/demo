import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/Layout";
import { deliveryOptions, paymentOptions } from "@/lib/checkout";

export const Route = createFileRoute("/delivery")({
  head: () => ({ meta: [{ title: "Доставка и оплата — RIVEX" }, { name: "description", content: "Условия доставки и способы оплаты в RIVEX." }, { property: "og:title", content: "Доставка и оплата — RIVEX" }, { property: "og:description", content: "Курьер, регионы, самовывоз, рассрочка." }] }),
  component: () => (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <PageTitle title="Доставка и оплата" />
      <h2 className="mb-4 text-2xl font-bold">Доставка</h2>
      <div className="grid gap-4 md:grid-cols-3">{deliveryOptions.map((o) => <div key={o.id} className="rounded-3xl border border-border bg-card p-6"><p className="font-semibold">{o.title}</p><p className="mt-2 text-sm text-muted-foreground">{o.sub}</p></div>)}</div>
      <h2 className="mb-4 mt-12 text-2xl font-bold">Оплата</h2>
      <div className="grid gap-4 md:grid-cols-2">{paymentOptions.map((o) => <div key={o.id} className="rounded-3xl border border-border bg-card p-6"><p className="font-semibold">{o.title}</p><p className="mt-2 text-sm text-muted-foreground">{o.sub}</p></div>)}</div>
    </div>
  ),
});
