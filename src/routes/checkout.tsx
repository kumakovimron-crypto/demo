import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/Layout";
import { formatPrice, getProduct } from "@/lib/products";
import { useStore } from "@/lib/store";
import { deliveryCost, deliveryOptions, paymentOptions } from "@/lib/checkout";
import { cn } from "@/lib/utils";
import { Empty } from "@/components/Empty";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Оформление заказа — RIVEX" }, { name: "description", content: "Оформите заказ в RIVEX." }, { property: "og:title", content: "Оформление заказа — RIVEX" }, { property: "og:description", content: "Быстрое оформление заказа." }] }),
  component: Checkout,
});

const field = "h-12 w-full rounded-2xl border border-input bg-surface px-4 outline-none transition focus:border-primary";

function Checkout() {
  const { cart, cartTotal, clearCart } = useStore();
  const [delivery, setDelivery] = useState(deliveryOptions[0]!.id);
  const [payment, setPayment] = useState(paymentOptions[0]!.id);
  const [done, setDone] = useState<string | null>(null);
  const ship = deliveryCost(delivery, cartTotal);

  if (done) return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center animate-rise">
      <CheckCircle2 className="mx-auto size-16 text-success" />
      <h1 className="mt-6 text-3xl font-bold">Заказ №{done} оформлен!</h1>
      <p className="mt-4 text-muted-foreground">Это тестовый заказ — деньги не списываются. Наш менеджер свяжется с вами для подтверждения.</p>
      <Button asChild variant="hero" size="xl" className="mt-8"><Link to="/catalog">Продолжить покупки</Link></Button>
    </div>
  );

  if (!cart.length) return <div className="mx-auto max-w-7xl px-4 py-12"><PageTitle title="Оформление заказа" /><Empty text="Корзина пуста — добавьте товары для оформления" /></div>;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const id = String(Math.floor(100000 + Math.random() * 900000));
    clearCart();
    setDone(id);
    toast.success("Заказ успешно оформлен", { description: `Номер заказа: ${id}` });
  };

  const Option = ({ active, onClick, title, sub }: { active: boolean; onClick: () => void; title: string; sub: string }) => (
    <button type="button" onClick={onClick} className={cn("rounded-2xl border p-4 text-left transition", active ? "border-primary bg-accent" : "border-border bg-surface hover:border-primary/50")}>
      <p className="font-semibold">{title}</p><p className="text-xs text-muted-foreground">{sub}</p>
    </button>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <PageTitle title="Оформление заказа" sub="Тестовый режим: оплата не списывается." />
      <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          <section className="space-y-4 rounded-3xl border border-border bg-card p-6">
            <h2 className="text-lg font-bold">Контактные данные</h2>
            <input required name="name" placeholder="Имя и фамилия" className={field} />
            <input required name="phone" type="tel" placeholder="Номер телефона, +998 __ ___-__-__" pattern="[+0-9\s\-()]{9,}" className={field} />
            <input required name="address" placeholder="Адрес доставки" className={field} />
            <textarea name="comment" placeholder="Комментарий к заказу" rows={3} className={cn(field, "h-auto py-3")} />
          </section>
          <section className="space-y-4 rounded-3xl border border-border bg-card p-6">
            <h2 className="text-lg font-bold">Способ доставки</h2>
            <div className="grid gap-3 sm:grid-cols-3">{deliveryOptions.map((o) => <Option key={o.id} active={delivery === o.id} onClick={() => setDelivery(o.id)} title={o.title} sub={o.sub} />)}</div>
          </section>
          <section className="space-y-4 rounded-3xl border border-border bg-card p-6">
            <h2 className="text-lg font-bold">Способ оплаты</h2>
            <div className="grid gap-3 sm:grid-cols-2">{paymentOptions.map((o) => <Option key={o.id} active={payment === o.id} onClick={() => setPayment(o.id)} title={o.title} sub={o.sub} />)}</div>
          </section>
        </div>
        <aside className="h-fit space-y-4 rounded-3xl border border-border bg-card p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold">Ваш заказ</h2>
          {cart.map(({ id, qty }) => { const p = getProduct(id); return p && <div key={id} className="flex justify-between gap-3 text-sm"><span className="text-muted-foreground">{p.name} × {qty}</span><span>{formatPrice(p.price * qty)}</span></div>; })}
          <div className="flex justify-between border-t border-border pt-4 text-sm"><span className="text-muted-foreground">Доставка</span><span>{ship ? formatPrice(ship) : "Бесплатно"}</span></div>
          <div className="flex justify-between text-xl font-bold"><span>Итого</span><span>{formatPrice(cartTotal + ship)}</span></div>
          <Button type="submit" variant="hero" size="xl" className="w-full">Подтвердить заказ</Button>
        </aside>
      </form>
    </div>
  );
}
