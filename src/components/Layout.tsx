import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Scale, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";

const nav = [
  { to: "/catalog", label: "Каталог" },
  { to: "/deals", label: "Скидки" },
  { to: "/about", label: "О магазине" },
  { to: "/delivery", label: "Доставка и оплата" },
  { to: "/contacts", label: "Контакты" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
      <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-glow">R</span>
      RIVEX
    </Link>
  );
}

function Badge({ n }: { n: number }) {
  if (!n) return null;
  return <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{n}</span>;
}

export function Header() {
  const { cartCount, favorites, compare } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/catalog", search: { q: q || undefined } });
    setOpen(false);
  };
  const icon = "relative grid size-10 place-items-center rounded-full text-foreground transition hover:bg-surface-raised";
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Logo />
        <nav className="ml-6 hidden gap-6 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm text-muted-foreground transition hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <form onSubmit={submit} className="ml-auto hidden max-w-xs flex-1 items-center gap-2 rounded-full border border-border bg-surface px-4 md:flex">
          <Search className="size-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск товаров и брендов" className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
        </form>
        <div className="ml-auto flex items-center md:ml-0">
          <Link to="/compare" className={icon} aria-label="Сравнение"><Scale className="size-5" /><Badge n={compare.length} /></Link>
          <Link to="/favorites" className={icon} aria-label="Избранное"><Heart className="size-5" /><Badge n={favorites.length} /></Link>
          <Link to="/cart" className={icon} aria-label="Корзина"><ShoppingBag className="size-5" /><Badge n={cartCount} /></Link>
          <button className={`${icon} lg:hidden`} onClick={() => setOpen(!open)} aria-label="Меню">{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border px-4 py-4 lg:hidden animate-rise">
          <form onSubmit={submit} className="mb-3 flex items-center gap-2 rounded-full border border-border bg-surface px-4 md:hidden">
            <Search className="size-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск" className="h-10 w-full bg-transparent text-sm outline-none" />
          </form>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-2 text-foreground">{n.label}</Link>
          ))}
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground">Технологии будущего уже сегодня. Официальная гарантия на всю технику.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Покупателям</p>
          <Link to="/catalog" className="block text-muted-foreground hover:text-foreground">Каталог</Link>
          <Link to="/deals" className="block text-muted-foreground hover:text-foreground">Скидки</Link>
          <Link to="/delivery" className="block text-muted-foreground hover:text-foreground">Доставка и оплата</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">RIVEX</p>
          <Link to="/about" className="block text-muted-foreground hover:text-foreground">О магазине</Link>
          <Link to="/reviews" className="block text-muted-foreground hover:text-foreground">Отзывы</Link>
          <Link to="/contacts" className="block text-muted-foreground hover:text-foreground">Контакты</Link>
        </div>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="font-semibold text-foreground">Связь</p>
          <p>+998 71 200-00-00</p>
          <p>info@rivex.uz</p>
          <p>Ташкент, ул. Амира Темура, 15</p>
        </div>
      </div>
      <p className="border-t border-border py-6 text-center text-xs text-muted-foreground">© 2026 RIVEX. Все права защищены.</p>
    </footer>
  );
}

export function PageTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-10 animate-rise">
      <h1 className="text-3xl font-bold md:text-5xl">{title}</h1>
      {sub && <p className="mt-3 max-w-2xl text-muted-foreground">{sub}</p>}
    </div>
  );
}
