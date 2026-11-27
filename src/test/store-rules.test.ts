import { describe, expect, it } from "vitest";
import { deliveryCost } from "@/lib/checkout";
import { filterProducts } from "@/lib/filter";
import { categories, products } from "@/lib/products";

describe("RIVEX rules", () => {
  it("has at least 8 products in each of 10 categories", () => {
    expect(categories).toHaveLength(10);
    for (const c of categories) expect(products.filter((p) => p.category === c.slug).length).toBeGreaterThanOrEqual(8);
  });
  it("sorts cheap to expensive", () => {
    const r = filterProducts(products, { sort: "cheap" });
    expect(r[0]!.price).toBeLessThanOrEqual(r[r.length - 1]!.price);
  });
  it("searches by brand", () => {
    expect(filterProducts(products, { q: "jbl" }).every((p) => p.brand === "JBL")).toBe(true);
  });
  it("courier is free from 1 000 000 sum", () => {
    expect(deliveryCost("courier", 1_000_000)).toBe(0);
    expect(deliveryCost("courier", 999_999)).toBe(50000);
  });
});
