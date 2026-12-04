import { CommerceProvider } from "./types";
import { mockCommerceProvider } from "./mock/provider";
import { shopifyCommerceProvider } from "./shopify/provider";

export * from "./types";
export * from "./mock/products";
export * from "./mock/collections";

const providerType = process.env.COMMERCE_PROVIDER || "mock";

export const commerce: CommerceProvider =
  providerType === "shopify" ? shopifyCommerceProvider : mockCommerceProvider;
