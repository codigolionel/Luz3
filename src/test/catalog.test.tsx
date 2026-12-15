import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import ProductsSection from "@/components/sections/ProductsSection";
vi.mock("@/hooks/useProducts", () => ({ useProducts: () => ({ products: [
  { id: 1, title: "Torta de prueba", category: "Tortas", image: "cake.webp", description: "Torta artesanal" },
  { id: 2, title: "Cupcake de prueba", category: "Cupcakes", image: "cupcake.webp", description: "Cupcake artesanal" },
] }) }));
vi.mock("@/components/sections/ProductCard", async () => {
  const { forwardRef } = await import("react");
  return { default: forwardRef<HTMLElement, { product: { title: string } }>(({ product }, ref) => <article ref={ref}>{product.title}</article>) };
});
vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
beforeEach(() => window.history.replaceState(null, "", "/"));
afterEach(cleanup);
describe("Filtros del catálogo", () => {
  it("abre en Tortas y deja Todos al final", () => {
    render(<ProductsSection />);
    expect(screen.getAllByRole("button").slice(-1)[0]).toHaveTextContent("Todos");
    expect(screen.getByRole("button", { name: "Tortas" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("article")).toHaveTextContent("Torta de prueba");
  });
  it("filtra una categoría y permite volver a Todos", () => {
    render(<ProductsSection />);
    fireEvent.click(screen.getByRole("button", { name: "Cupcakes" }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("article")).toHaveTextContent("Cupcake de prueba");
    fireEvent.click(screen.getByRole("button", { name: "Todos" }));
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });
  it("respeta los enlaces directos a una categoría", () => {
    window.history.replaceState(null, "", "/#catalogo?category=Cupcakes");
    render(<ProductsSection />);
    expect(screen.getByRole("button", { name: "Cupcakes" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });
});
