import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import FeaturedFishCarousel from "@/components/home/FeaturedFishCarousel";

describe("featured fish states", () => {
  const props = { fish: [], isLoading: false, isError: false, onRetry: vi.fn() };

  it("shows loading only while loading", () => {
    const { rerender } = render(<FeaturedFishCarousel {...props} isLoading />);
    expect(screen.queryByText("Não há peixes em destaque de momento.")).not.toBeInTheDocument();
    rerender(<FeaturedFishCarousel {...props} />);
    expect(screen.getByText("Não há peixes em destaque de momento.")).toBeInTheDocument();
    expect(screen.queryByText("Peixes em destaque a carregar...")).not.toBeInTheDocument();
  });

  it("offers a retry when loading fails", () => {
    render(<FeaturedFishCarousel {...props} isError />);
    expect(screen.getByText("Não foi possível carregar os peixes em destaque.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(props.onRetry).toHaveBeenCalledOnce();
  });
});
