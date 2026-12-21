/** Sheet column E is a flag, not a quantity. */
export function parseStockFlag(value: string | null | undefined): 0 | 1 | null {
  const flag = value?.trim();
  return flag === "1" ? 1 : flag === "0" ? 0 : null;
}

export function stockLabel(stock: number | null | undefined): string {
  return stock === 1 ? "Em Stock" : stock === 0 ? "Sob Encomenda" : "Encomende para confirmar a disponibilidade";
}
