import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Truck, CreditCard, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/ProductCard";
import { ReviewsList } from "@/components/Reviews";
import { categories, products } from "@/lib/products";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RIVEX — технологии будущего уже сегодня" },
      { name: "description", content: "Лучшие смартфоны, ноутбуки, компьютеры и аксессуары в одном месте. Доставка по Узбекистану." },
      { property: "og:title", content: "RIVEX — технологии будущего уже сегодня" },
      { property: "og:description", content: "Смартфоны, ноутбуки, ПК, наушники и телевизоры с официальной гарантией." },
    ],
  }),
  component: Home,
});

function Section({ title, link, children }: { title: string; link?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mx-auto mt-24 max-w-7xl px-4">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold md:text-4xl">{title}</h2>
        {link}
      </div>
      {children}
    </section>
  );
}

const more = (to: "/catalog" | "/deals", label = "Смотреть все") => (
  <Link to={to} className="flex items-center gap-1 text-sm text-primary hover:gap-2 transition-all">{label}<ArrowRight className="size-4" /></Link>
);

function Home() {
  const hits = products.filter((p) => p.isHit).sort((a, b) => b.popularity - a.popularity).slice(0, 8);
  const news = products.filter((p) => p.isNew).slice(0, 8);
  const deals = products.filter((p) => p.oldPrice).slice(0, 4);
  const popular = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-14 lg:grid-cols-2 lg:pt-24">
          <div className="animate-rise">
            <span className="inline-block rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur">Официальная гарантия · Доставка по Узбекистану</span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] md:text-6xl">
              <span className="text-gradient">RIVEX</span> — технологии будущего уже сегодня
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">Откройте мир современных технологий. Лучшие смартфоны, ноутбуки, компьютеры и аксессуары в одном месте.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl"><Link to="/catalog">Перейти в каталог <ArrowRight /></Link></Button>
              <Button asChild variant="glass" size="xl"><Link to="/catalog" search={{ sort: "new" }}>Смотреть новинки</Link></Button>
            </div>
          </div>
          <img src={hero} alt="Смартфон, ноутбук, наушники и умные часы" className="w-full animate-float rounded-3xl" width={1672} height={941} />
        </div>
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
          {[[Truck, "Доставка за 24 часа"], [ShieldCheck, "Официальная гарантия"], [CreditCard, "Рассрочка 0%"], [Headphones, "Поддержка 24/7"]].map(([Icon, t]) => {
            const I = Icon as typeof Truck;
            return (
              <div key={t as string} className="flex items-center gap-3 rounded-2xl border border-border bg-surface/60 p-4 backdrop-blur">
                <I className="size-5 text-primary" /><span className="text-sm">{t as string}</span>
              </div>
            );
          })}
        </div>
      </section>

      <Section title="Категории" link={more("/catalog", "Весь каталог")}>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c, i) => (
            <Link key={c.slug} to="/catalog" search={{ cat: c.slug }} className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-border animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
              <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute bottom-0 p-4">
                <p className="font-display font-semibold leading-tight">{c.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Хиты продаж" link={more("/catalog")}><ProductGrid items={hits} /></Section>

      <section className="mx-auto mt-24 max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-10 md:p-16">
          <div className="absolute inset-0 bg-hero" />
          <div className="relative max-w-xl">
            <p className="text-sm uppercase tracking-widest text-primary">Чёрная пятница в RIVEX</p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">Скидки до 20% на технику</h2>
            <p className="mt-4 text-muted-foreground">Смартфоны, ноутбуки и наушники по лучшим ценам сезона.</p>
            <Button asChild variant="hero" size="xl" className="mt-8"><Link to="/deals">Смотреть скидки</Link></Button>
          </div>
        </div>
      </section>

      <Section title="Новинки" link={more("/catalog")}><ProductGrid items={news} /></Section>
      <Section title="Скидки" link={more("/deals")}><ProductGrid items={deals} /></Section>
      <Section title="Популярные товары"><ProductGrid items={popular} /></Section>
      <Section title="Отзывы покупателей"><ReviewsList limit={3} /></Section>
    </>
  );
}
