import type { Product } from "./products";

export type Sort = "popular" | "cheap" | "expensive" | "rating" | "new";
export type Filters = { q?: string; cat?: string; brands?: string[]; min?: number; max?: number; minRating?: number; sort?: Sort };

export function filterProducts(list: Product[], f: Filters): Product[] {
  const q = (f.q ?? "").trim().toLowerCase();
  const res = list.filter(
    (p) =>
      (!q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)) &&
      (!f.cat || p.category === f.cat) &&
      (!f.brands?.length || f.brands.includes(p.brand)) &&
      p.price >= (f.min ?? 0) &&
      p.price <= (f.max ?? Infinity) &&
      p.rating >= (f.minRating ?? 0),
  );
  const s = f.sort ?? "popular";
  const cmp: Record<Sort, (a: Product, b: Product) => number> = {
    popular: (a, b) => b.popularity - a.popularity,
    cheap: (a, b) => a.price - b.price,
    expensive: (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    new: (a, b) => Number(b.isNew) - Number(a.isNew),
  };
  return [...res].sort(cmp[s]);
}
