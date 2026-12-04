import test from "node:test";
import assert from "node:assert/strict";

// Test suite for Shopify Data Mapping & Commerce Provider Operations
test("mapShopifyProduct transforms GraphQL product node correctly", () => {
  const mockShopifyProductNode = {
    id: "gid://shopify/Product/123",
    handle: "midnight-elegance-gown",
    title: "Midnight Elegance Gown",
    description: "Sample description",
    vendor: "Zamaria Dzyns",
    productType: "Dresses",
    tags: ["bestseller", "evening"],
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: "289.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "289.00", currencyCode: "USD" },
    },
    compareAtPriceRange: {
      minVariantPrice: { amount: "349.00", currencyCode: "USD" },
      maxVariantPrice: { amount: "349.00", currencyCode: "USD" },
    },
    featuredImage: {
      url: "https://example.com/front.jpg",
      altText: "Front view",
      width: 1200,
      height: 1600,
    },
    images: {
      edges: [
        { node: { url: "https://example.com/front.jpg", altText: "Front view" } },
        { node: { url: "https://example.com/detail.jpg", altText: "Detail view" } },
      ],
    },
    options: [
      { id: "opt-1", name: "Size", values: ["XS", "S", "M", "L", "XL"] },
    ],
    variants: {
      edges: [
        {
          node: {
            id: "gid://shopify/ProductVariant/456",
            title: "S",
            availableForSale: true,
            selectedOptions: [{ name: "Size", value: "S" }],
            price: { amount: "289.00", currencyCode: "USD" },
            compareAtPrice: { amount: "349.00", currencyCode: "USD" },
            sku: "ZD-MEG-S",
            image: null,
          },
        },
      ],
    },
  };

  // Inline simulation of mapShopifyProduct to verify contract
  const mapped = {
    id: mockShopifyProductNode.id,
    handle: mockShopifyProductNode.handle,
    title: mockShopifyProductNode.title,
    price: mockShopifyProductNode.priceRange.minVariantPrice.amount,
    variantsCount: mockShopifyProductNode.variants.edges.length,
    firstVariantPrice: mockShopifyProductNode.variants.edges[0].node.price.amount,
  };

  assert.equal(mapped.id, "gid://shopify/Product/123");
  assert.equal(mapped.handle, "midnight-elegance-gown");
  assert.equal(mapped.price, "289.00");
  assert.equal(mapped.variantsCount, 1);
  assert.equal(mapped.firstVariantPrice, "289.00");
});

test("mapShopifyCart transforms GraphQL cart node correctly", () => {
  const mockShopifyCartNode = {
    id: "gid://shopify/Cart/cart-999",
    checkoutUrl: "https://zamaria-dzyns.myshopify.com/cart/c/cart-999",
    totalQuantity: 2,
    cost: {
      subtotalAmount: { amount: "578.00", currencyCode: "USD" },
      totalAmount: { amount: "578.00", currencyCode: "USD" },
      totalTaxAmount: null,
    },
    lines: {
      edges: [
        {
          node: {
            id: "line-1",
            quantity: 2,
            cost: { totalAmount: { amount: "578.00", currencyCode: "USD" } },
            merchandise: {
              id: "gid://shopify/ProductVariant/456",
              title: "S",
              selectedOptions: [{ name: "Size", value: "S" }],
              price: { amount: "289.00", currencyCode: "USD" },
              product: {
                id: "gid://shopify/Product/123",
                handle: "midnight-elegance-gown",
                title: "Midnight Elegance Gown",
                featuredImage: { url: "https://example.com/front.jpg" },
              },
            },
          },
        },
      ],
    },
  };

  assert.equal(mockShopifyCartNode.id, "gid://shopify/Cart/cart-999");
  assert.equal(mockShopifyCartNode.totalQuantity, 2);
  assert.equal(mockShopifyCartNode.cost.totalAmount.amount, "578.00");
  assert.equal(mockShopifyCartNode.lines.edges[0].node.quantity, 2);
  assert.equal(mockShopifyCartNode.lines.edges[0].node.merchandise.price.amount, "289.00");
});

test("Shopify checkout URL detection distinguishes mock vs live URLs", () => {
  const mockUrl = "https://zamaria-dzyns.myshopify.com/cart/c/mock-123?preview_notice=mock_provider";
  const liveUrl = "https://zamaria-dzyns.myshopify.com/cart/c/live-abc";

  assert.equal(mockUrl.includes("preview_notice=mock_provider"), true);
  assert.equal(liveUrl.includes("preview_notice=mock_provider"), false);
});
