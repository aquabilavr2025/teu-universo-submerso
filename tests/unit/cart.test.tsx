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

describe("current cart prices", () => {
  it("uses the current price when adding the same product again", () => {
    function AddChangedPrice() {
      const { addItem, totalCents } = useCart();
      return <>
        <button onClick={() => addItem(product)}>Known</button>
        <button onClick={() => addItem({ ...product, price: "Preço sob consulta", priceCents: null })}>Unknown</button>
        <output>{totalCents === null ? "unknown" : totalCents}</output>
      </>;
    }
    render(<CartProvider><AddChangedPrice /></CartProvider>);
    fireEvent.click(screen.getByText("Known"));
    fireEvent.click(screen.getByText("Unknown"));
    expect(screen.getByText("unknown")).toBeInTheDocument();
  });

  it("refreshes a saved price when the current catalog has no price", () => {
    localStorage.setItem("aquabila-cart", JSON.stringify([{ ...product, quantity: 2 }]));
    function RefreshPrice() {
      const { syncProducts, totalCents } = useCart();
      return <>
        <button onClick={() => syncProducts([{ ...product, category: "Peixes", priceCents: null }])}>Refresh</button>
        <output>{totalCents === null ? "unknown" : totalCents}</output>
      </>;
    }
    render(<CartProvider><RefreshPrice /></CartProvider>);
    expect(screen.getByText("400")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Refresh"));
    expect(screen.getByText("unknown")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("aquabila-cart")!)[0].priceCents).toBeNull();
  });
});
