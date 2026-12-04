export function formatPrice(amount: number | string, currencyCode: string = "USD"): string {
  const numericAmount = typeof amount === "string" ? parseFloat(amount) : amount;
  if (isNaN(numericAmount)) return "$0.00";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: numericAmount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(numericAmount);
}

export function calculateDiscount(price: number | string, compareAtPrice?: number | string | null): number {
  if (!compareAtPrice) return 0;
  const numPrice = typeof price === "string" ? parseFloat(price) : price;
  const numCompare = typeof compareAtPrice === "string" ? parseFloat(compareAtPrice) : compareAtPrice;
  if (isNaN(numPrice) || isNaN(numCompare) || numCompare <= numPrice) return 0;
  return Math.round(((numCompare - numPrice) / numCompare) * 100);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
