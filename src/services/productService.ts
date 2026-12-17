import productsData from "@/data/products.json";
import type { Product } from "@/data/types";

const rows: Array<Product | { _comment: string; id?: undefined }> = productsData;

export const products = rows.filter(
  (row): row is Product => typeof row.id === "number",
);
