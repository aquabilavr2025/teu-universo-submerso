import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProductDetailModal from "@/components/ui/ProductDetailModal";
import { CartProvider } from "@/contexts/CartContext";

describe("product detail modal", () => {
  it("shows the description without an empty details section", () => {
    render(
      <CartProvider>
        <ProductDetailModal
          open
          onOpenChange={() => {}}
          product={{
            id: "n-neon", routeId: "n-neon", name: "Neon", image: "/placeholder.svg",
            price: "2,00 €", priceCents: 200, description: "Peixe tropical", stock: 1,
          }}
        />
      </CartProvider>,
    );
    expect(screen.queryByRole("button", { name: "Detalhes" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Descrição" }));
    expect(screen.getByText("Peixe tropical")).toBeInTheDocument();
  });
});
