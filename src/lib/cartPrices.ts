import type { CartItem } from "@/contexts/cart-context";
import { formatPriceCents, parsePriceCents } from "./prices";

/** Convert old saved prices without trusting the old numeric zero fallback. */
export function restoreCartPrices(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item.id !== "string" || typeof item.name !== "string" ||
        !Number.isSafeInteger(item.quantity) || item.quantity < 1) return [];
    let cents: number | null;
    if ("priceCents" in item) {
      cents = Number.isSafeInteger(item.priceCents) && item.priceCents >= 0 ? item.priceCents : null;
    } else {
      const parsed = parsePriceCents(typeof item.price === "string" ? item.price : null);
      // Old code also saved missing prices as zero, so a legacy zero is ambiguous.
      cents = parsed !== null && parsed > 0 ? parsed : null;
    }
    return [{
      id: item.id, name: item.name, image: typeof item.image === "string" ? item.image : "",
      ...(typeof item.sheet === "string" ? { sheet: item.sheet } : {}),
      ...(item.stock === 0 || item.stock === 1 || item.stock === null ? { stock: item.stock } : {}),
      quantity: item.quantity, priceCents: cents, price: formatPriceCents(cents),
    }];
  });
}

export function cartTotalCents(items: CartItem[]): number | null {
  let total = 0;
  for (const item of items) {
    if (item.priceCents === null) return null;
    total += item.priceCents * item.quantity;
  }
  return Number.isSafeInteger(total) ? total : null;
}

export function buildWhatsAppMessage(items: CartItem[]): string {
  if (!items.length) return "";
  const lines = items.map((item, index) =>
    `${index + 1}. ${item.name} - ${item.quantity}x - ${formatPriceCents(item.priceCents)}`
  ).join("\n");
  const total = cartTotalCents(items);
  const intro = total === null ? "Gostaria de pedir um orçamento para os seguintes itens" : "Gostaria de encomendar os seguintes itens";
  const totalLine = total === null ? "" : `\n\nTotal: ${formatPriceCents(total)}`;
  return `Olá AquaBila! ${intro}:\n\n${lines}${totalLine}\n\nPor favor, confirmem a disponibilidade.`;
}
