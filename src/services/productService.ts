import productsData from "@/data/products.json";
import type { Product } from "@/data/types";

export const products = productsData.filter(
  (row): row is Product => typeof row.id === "number",
);
