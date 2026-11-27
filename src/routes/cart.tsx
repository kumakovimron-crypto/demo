import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/Empty";
import { PageTitle } from "@/components/Layout";
import { formatPrice, getProduct } from "@/lib/products";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Корзина — RIVEX" }, { name: "description", content: "Ваша корзина в магазине RIVEX." }, { property: "og:title", content: "Корзина — RIVEX" }, { property: "og:description", content: "Товары, выбранные в RIVEX." }] }),
  component: Cart,
});


function Cart() {
  const { cart, setQty, removeFromCart, cartTotal, cartCount } = useStore();
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <PageTitle title="Корзина" />
      {!cart.length ? <Empty text="Ваша корзина пока пуста" /> : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cart.map(({ id, qty }) => {
              const p = getProduct(id);
              if (!p) return null;
              return (
                <div key={id} className="flex gap-4 rounded-3xl border border-border bg-card p-4 animate-rise">
                  <img src={p.image} alt={p.name} className="size-24 rounded-2xl object-cover" />
                  <div className="flex flex-1 flex-col">
                    <Link to="/product/$id" params={{ id }} className="font-semibold hover:text-primary">{p.name}</Link>
                    <p className="text-sm text-muted-foreground">{formatPrice(p.price)} за шт.</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                      <div className="flex items-center rounded-full border border-border">
                        <button aria-label="Меньше" className="grid size-9 place-items-center" onClick={() => setQty(id, qty - 1)}><Minus className="size-4" /></button>
                        <span className="w-8 text-center font-semibold">{qty}</span>
                        <button aria-label="Больше" className="grid size-9 place-items-center" onClick={() => setQty(id, qty + 1)}><Plus className="size-4" /></button>
                      </div>
                      <p className="font-bold">{formatPrice(p.price * qty)}</p>
                      <button aria-label="Удалить" onClick={() => removeFromCart(id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="size-5" /></button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="h-fit space-y-4 rounded-3xl border border-border bg-card p-6 lg:sticky lg:top-24">
            <div className="flex justify-between text-sm text-muted-foreground"><span>Товаров</span><span>{cartCount} шт.</span></div>
            <div className="flex justify-between text-sm text-muted-foreground"><span>Доставка</span><span>Рассчитывается при оформлении</span></div>
            <div className="flex justify-between border-t border-border pt-4 text-xl font-bold"><span>Итого</span><span>{formatPrice(cartTotal)}</span></div>
            <Button asChild variant="hero" size="xl" className="w-full"><Link to="/checkout">Оформить заказ</Link></Button>
          </div>
        </div>
      )}
    </div>
  );
}
