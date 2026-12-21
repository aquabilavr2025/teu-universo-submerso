import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CartProvider, useCart } from "@/contexts/CartContext";

const product = {
  id: "peixes-1",
  name: "Neon",
  price: "2€",
  priceCents: 200,
  image: "/placeholder.svg",
};

function CartProbe() {
  const { addItem, removeItem, totalItems, totalCents } = useCart();
  return (
    <>
      <button onClick={() => addItem(product)}>Add</button>
      <button onClick={() => removeItem(product.id)}>Remove</button>
      <output>{totalItems} items / {totalCents === null ? "unknown" : totalCents / 100} euros</output>
    </>
  );
}

describe("cart baseline", () => {
  it("combines repeated items and removes them", () => {
    render(<CartProvider><CartProbe /></CartProvider>);
    fireEvent.click(screen.getByText("Add"));
    fireEvent.click(screen.getByText("Add"));
    expect(screen.getByText("2 items / 4 euros")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Remove"));
    expect(screen.getByText("0 items / 0 euros")).toBeInTheDocument();
  });

  it("restores a valid saved cart", () => {
    localStorage.setItem("aquabila-cart", JSON.stringify([{ ...product, quantity: 3 }]));
    render(<CartProvider><CartProbe /></CartProvider>);
    expect(screen.getByText("3 items / 6 euros")).toBeInTheDocument();
  });
});
