import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import ProductsSection from "@/components/sections/ProductsSection";
vi.mock("@/services/productService", () => ({ products: [
  { id: 1, title: "Torta de prueba", category: "Tortas", image: "cake.webp", description: "Torta artesanal" },
  { id: 2, title: "Cupcake de prueba", category: "Cupcakes", image: "cupcake.webp", description: "Cupcake artesanal" },
] }));
vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
beforeEach(() => window.history.replaceState(null, "", "/"));
afterEach(cleanup);
describe("Filtros del catálogo", () => {
  it("abre en Tortas y deja Todos al final", () => {
    render(<ProductsSection />);
    const filters = screen.getByRole("group", { name: "Elegí una categoría para ver los productos" });
    expect(filters.lastElementChild).toHaveTextContent("Todos");
    expect(screen.getByRole("button", { name: "Tortas" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("article")).toHaveTextContent("Torta de prueba");
  });
  it("filtra una categoría y permite volver a Todos", () => {
    render(<ProductsSection />);
    fireEvent.click(screen.getByRole("button", { name: "Cupcakes" }));
    expect(screen.getByRole("heading", { name: "Cupcake de prueba" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Todos" }));
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });
  it("respeta los enlaces directos a una categoría", () => {
    window.history.replaceState(null, "", "/#catalogo?category=Cupcakes");
    render(<ProductsSection />);
    expect(screen.getByRole("button", { name: "Cupcakes" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });

  it("usa la categoría inicial cuando el enlace está mal codificado", () => {
    window.history.replaceState(null, "", "/#catalogo?category=%E0%A4%A");
    render(<ProductsSection />);
    expect(screen.getByRole("button", { name: "Tortas" })).toHaveAttribute("aria-pressed", "true");
  });

  it("actualiza el filtro al navegar por el historial", () => {
    render(<ProductsSection />);
    window.history.replaceState(null, "", "/#catalogo?category=Cupcakes");
    fireEvent.popState(window);
    expect(screen.getByRole("button", { name: "Cupcakes" })).toHaveAttribute("aria-pressed", "true");
  });

  it("cierra la ficha con Escape, vuelve a la entrada anterior y restaura el foco", async () => {
    const previousLength = window.history.length;
    render(<ProductsSection />);
    const trigger = screen.getByRole("button", { name: "Ver detalle de Torta de prueba" });
    trigger.focus();
    fireEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Torta de prueba" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveFocus();
    expect(window.history.length).toBeGreaterThan(previousLength);

    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(window.history.state).toBeNull());
    expect(trigger).toHaveFocus();
  });
});
