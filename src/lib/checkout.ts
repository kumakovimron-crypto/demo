export const FREE_DELIVERY_FROM = 1_000_000;

export const deliveryOptions = [
  { id: "courier", title: "Курьером", sub: "Ташкент, за 24 часа · 50 000 сум, бесплатно от 1 000 000 сум", price: 50000 },
  { id: "regions", title: "По регионам", sub: "2–4 дня · 90 000 сум", price: 90000 },
  { id: "pickup", title: "Самовывоз", sub: "Из магазина RIVEX · бесплатно", price: 0 },
];

export const paymentOptions = [
  { id: "cash", title: "Наличными", sub: "При получении" },
  { id: "card", title: "Картой при получении", sub: "Uzcard, Humo, Visa" },
  { id: "click", title: "Click / Payme", sub: "Онлайн (тестовый режим)" },
  { id: "installment", title: "Рассрочка 0%", sub: "До 12 месяцев" },
];

export function deliveryCost(id: string, total: number): number {
  const o = deliveryOptions.find((d) => d.id === id);
  if (!o) return 0;
  if (id === "courier" && total >= FREE_DELIVERY_FROM) return 0;
  return o.price;
}
