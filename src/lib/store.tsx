import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { getProduct } from "./products";

type CartItem = { id: string; qty: number };
type Store = {
  cart: CartItem[];
  favorites: string[];
  compare: string[];
  addToCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleFavorite: (id: string) => void;
  toggleCompare: (id: string) => void;
  cartCount: number;
  cartTotal: number;
};

const Ctx = createContext<Store | null>(null);

export function cartTotalOf(cart: CartItem[]) {
  return cart.reduce((s, i) => s + (getProduct(i.id)?.price ?? 0) * i.qty, 0);
}

function usePersist<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const s = localStorage.getItem(key);
      if (s) setV(JSON.parse(s));
    } catch {}
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (ready) localStorage.setItem(key, JSON.stringify(v));
  }, [key, v, ready]);
  return [v, setV] as const;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = usePersist<CartItem[]>("rivex-cart", []);
  const [favorites, setFav] = usePersist<string[]>("rivex-fav", []);
  const [compare, setCompare] = usePersist<string[]>("rivex-compare", []);
  const name = (id: string) => getProduct(id)?.name ?? "Товар";

  const store: Store = {
    cart,
    favorites,
    compare,
    addToCart: (id) => {
      setCart((c) => (c.some((i) => i.id === id) ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...c, { id, qty: 1 }]));
      toast.success("Добавлено в корзину", { description: name(id) });
    },
    setQty: (id, qty) => setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i)))),
    removeFromCart: (id) => {
      setCart((c) => c.filter((i) => i.id !== id));
      toast("Товар удалён из корзины", { description: name(id) });
    },
    clearCart: () => setCart([]),
    toggleFavorite: (id) => {
      const has = favorites.includes(id);
      setFav((f) => (has ? f.filter((x) => x !== id) : [...f, id]));
      toast(has ? "Удалено из избранного" : "Добавлено в избранное", { description: name(id) });
    },
    toggleCompare: (id) => {
      const has = compare.includes(id);
      if (!has && compare.length >= 4) {
        toast.error("Можно сравнить не более 4 товаров");
        return;
      }
      setCompare((f) => (has ? f.filter((x) => x !== id) : [...f, id]));
      toast(has ? "Убрано из сравнения" : "Добавлено к сравнению", { description: name(id) });
    },
    cartCount: cart.reduce((s, i) => s + i.qty, 0),
    cartTotal: cartTotalOf(cart),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore outside provider");
  return s;
}
