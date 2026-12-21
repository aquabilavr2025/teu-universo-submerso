/** Parse a sheet price into integer euro cents. Unknown or invalid values stay unknown. */
export function parsePriceCents(value: string | null | undefined): number | null {
  if (value == null) return null;
  let text = value.trim().replace(/^€\s*|\s*€$/g, "").trim();
  if (/^\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[.,]\d{1,2})?$/.test(text)) {
    text = text.replace(/[ \u00a0\u202f]/g, "");
  }
  if (!text || !/^[\d.,]+$/.test(text)) return null;

  if (text.includes(",") && text.includes(".")) {
    const decimal = text.lastIndexOf(",") > text.lastIndexOf(".") ? "," : ".";
    const group = decimal === "," ? "." : ",";
    const parts = text.split(decimal);
    if (parts.length !== 2 || !/^\d{1,2}$/.test(parts[1])) return null;
    const groups = parts[0].split(group);
    if (!/^\d{1,3}$/.test(groups[0]) || groups.slice(1).some((part) => !/^\d{3}$/.test(part))) return null;
    text = groups.join("") + "." + parts[1];
  } else if (/[.,]/.test(text)) {
    const parts = text.split(/[.,]/);
    if (parts.length === 2 && /^\d+$/.test(parts[0]) && /^\d{1,2}$/.test(parts[1])) {
      text = parts[0] + "." + parts[1];
    } else if (/^\d{1,3}$/.test(parts[0]) && parts.length > 1 && parts.slice(1).every((part) => /^\d{3}$/.test(part))) {
      text = parts.join("");
    } else return null;
  }
  const [whole, fraction = ""] = text.split(".");
  if (!/^\d+$/.test(whole)) return null;
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}

const euroFormat = new Intl.NumberFormat("pt-PT", {
  style: "currency", currency: "EUR", minimumFractionDigits: 2,
});

export function formatPriceCents(cents: number | null): string {
  return cents === null ? "Preço sob consulta" : euroFormat.format(cents / 100);
}
