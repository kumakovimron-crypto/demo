import { Star } from "lucide-react";

export const reviews = [
  { name: "Азиз Каримов", city: "Ташкент", text: "Заказал iPhone 15 Pro Max — доставили на следующий день, всё запечатано, гарантия официальная. Отличный сервис!", rating: 5 },
  { name: "Мадина Юсупова", city: "Самарканд", text: "Брала MacBook Air в рассрочку. Консультант помог выбрать конфигурацию, всё быстро и понятно.", rating: 5 },
  { name: "Тимур Ахмедов", city: "Ташкент", text: "Собрал игровой сетап: монитор, мышь Logitech и гарнитуру. Цены ниже, чем в других магазинах.", rating: 5 },
  { name: "Нигора Рахимова", city: "Бухара", text: "Купила Galaxy Watch6 маме в подарок. Красивая упаковка и вежливый курьер.", rating: 4 },
  { name: "Шахзод Турсунов", city: "Наманган", text: "Телевизор LG OLED — картинка восторг. Доставили и помогли установить.", rating: 5 },
  { name: "Елена Ким", city: "Ташкент", text: "Удобный сайт, понравилось сравнение товаров. Выбрала наушники Sony за пять минут.", rating: 5 },
];

export function ReviewsList({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {reviews.slice(0, limit ?? reviews.length).map((r) => (
        <div key={r.name} className="rounded-3xl border border-border bg-card p-6 transition hover:border-primary/40">
          <div className="flex gap-0.5">{Array.from({ length: 5 }, (_, i) => <Star key={i} className={i < r.rating ? "size-4 fill-star text-star" : "size-4 text-muted"} />)}</div>
          <p className="mt-4 text-sm leading-relaxed">«{r.text}»</p>
          <p className="mt-5 font-semibold">{r.name}</p>
          <p className="text-xs text-muted-foreground">{r.city}</p>
        </div>
      ))}
    </div>
  );
}
