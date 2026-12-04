import {
  CommerceProvider,
  Product,
  Collection,
  Cart,
  CartLine,
  CartLineInput,
  CartLineUpdateInput,
  GetProductsParams,
  PageInfo,
} from "../types";
import { mockProducts } from "./products";
import { mockCollections } from "./collections";

const mockCarts = new Map<string, Cart>();

function generateId(): string {
  return "mock-cart-" + Math.random().toString(36).substring(2, 9);
}

function calculateCartTotals(lines: CartLine[]): { subtotal: string; totalQuantity: number } {
  let subtotal = 0;
  let totalQuantity = 0;

  for (const line of lines) {
    const unitPrice = parseFloat(line.merchandise.price.amount);
    subtotal += unitPrice * line.quantity;
    totalQuantity += line.quantity;
  }

  return {
    subtotal: subtotal.toFixed(2),
    totalQuantity,
  };
}

export const mockCommerceProvider: CommerceProvider = {
  async getProducts(params?: GetProductsParams): Promise<{ products: Product[]; pageInfo: PageInfo }> {
    let result = [...mockProducts];

    // Filter by collection
    if (params?.collection) {
      const handle = params.collection.toLowerCase();
      if (handle === "sarees") {
        result = result.filter((p) => p.productType.toLowerCase() === "sarees");
      } else if (handle === "jewellery") {
        result = result.filter((p) => p.productType.toLowerCase() === "jewellery");
      } else if (handle === "dresses" || handle === "gowns") {
        result = result.filter((p) => p.productType.toLowerCase() === "dresses");
      } else if (handle === "clothing" || handle === "ethnic-wear") {
        result = result.filter((p) => p.productType.toLowerCase() === "clothing");
      } else if (handle === "bestsellers") {
        result = result.filter((p) => p.tags.includes("bestseller"));
      } else if (handle === "weddings") {
        result = result.filter((p) => p.tags.includes("weddings"));
      } else if (handle === "festive") {
        result = result.filter((p) => p.tags.includes("festive"));
      }
    }

    // Filter by product type
    if (params?.productType) {
      const targetType = params.productType.toLowerCase();
      result = result.filter((p) => p.productType.toLowerCase() === targetType);
    }

    // Filter by search query
    if (params?.query) {
      const q = params.query.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Filter by price range
    if (params?.minPrice !== undefined) {
      result = result.filter((p) => parseFloat(p.priceRange.minVariantPrice.amount) >= (params.minPrice ?? 0));
    }
    if (params?.maxPrice !== undefined) {
      result = result.filter((p) => parseFloat(p.priceRange.minVariantPrice.amount) <= (params.maxPrice ?? Infinity));
    }

    // Sorting
    if (params?.sortKey === "PRICE") {
      result.sort((a, b) => {
        const pA = parseFloat(a.priceRange.minVariantPrice.amount);
        const pB = parseFloat(b.priceRange.minVariantPrice.amount);
        return params.reverse ? pB - pA : pA - pB;
      });
    } else if (params?.sortKey === "BEST_SELLING") {
      result.sort((a, b) => {
        const aBest = a.tags.includes("bestseller") ? 1 : 0;
        const bBest = b.tags.includes("bestseller") ? 1 : 0;
        return bBest - aBest;
      });
    } else if (params?.sortKey === "TITLE") {
      result.sort((a, b) => (params.reverse ? b.title.localeCompare(a.title) : a.title.localeCompare(b.title)));
    }

    const limit = params?.limit || 20;
    const paginated = result.slice(0, limit);

    return {
      products: paginated,
      pageInfo: {
        hasNextPage: result.length > limit,
        hasPreviousPage: false,
        startCursor: paginated[0]?.id || null,
        endCursor: paginated[paginated.length - 1]?.id || null,
      },
    };
  },

  async getProductByHandle(handle: string): Promise<Product | null> {
    const product = mockProducts.find((p) => p.handle === handle);
    return product || null;
  },

  async getCollections(): Promise<Collection[]> {
    return mockCollections;
  },

  async getCollectionByHandle(handle: string): Promise<Collection | null> {
    const col = mockCollections.find((c) => c.handle === handle);
    return col || null;
  },

  async searchProducts(query: string, limit: number = 8): Promise<Product[]> {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return mockProducts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, limit);
  },

  async createCart(lines: CartLineInput[] = []): Promise<Cart> {
    const cartId = generateId();
    const cartLines: CartLine[] = [];

    for (const input of lines) {
      let foundProduct: Product | undefined;
      let foundVariant: Product["variants"][0] | undefined;

      for (const prod of mockProducts) {
        const v = prod.variants.find((variant) => variant.id === input.merchandiseId);
        if (v) {
          foundProduct = prod;
          foundVariant = v;
          break;
        }
      }

      if (foundProduct && foundVariant) {
        cartLines.push({
          id: "line-" + Math.random().toString(36).substring(2, 9),
          quantity: input.quantity,
          merchandise: {
            id: foundVariant.id,
            title: foundVariant.title,
            selectedOptions: foundVariant.selectedOptions,
            product: {
              id: foundProduct.id,
              handle: foundProduct.handle,
              title: foundProduct.title,
              featuredImage: foundProduct.featuredImage,
            },
            price: foundVariant.price,
          },
          cost: {
            totalAmount: {
              amount: (parseFloat(foundVariant.price.amount) * input.quantity).toFixed(2),
              currencyCode: foundVariant.price.currencyCode,
            },
          },
        });
      }
    }

    const totals = calculateCartTotals(cartLines);
    const newCart: Cart = {
      id: cartId,
      checkoutUrl: `https://zamaria-dzyns.myshopify.com/cart/c/${cartId}?preview_notice=mock_provider`,
      lines: cartLines,
      totalQuantity: totals.totalQuantity,
      cost: {
        subtotalAmount: { amount: totals.subtotal, currencyCode: "USD" },
        totalAmount: { amount: totals.subtotal, currencyCode: "USD" },
      },
    };

    mockCarts.set(cartId, newCart);
    return newCart;
  },

  async getCart(cartId: string): Promise<Cart | null> {
    return mockCarts.get(cartId) || null;
  },

  async addCartLines(cartId: string, lines: CartLineInput[]): Promise<Cart> {
    let cart = mockCarts.get(cartId);
    if (!cart) {
      cart = await this.createCart(lines);
      return cart;
    }

    const updatedLines = [...cart.lines];

    for (const input of lines) {
      const existingLineIndex = updatedLines.findIndex(
        (l) => l.merchandise.id === input.merchandiseId
      );

      if (existingLineIndex > -1) {
        const existing = updatedLines[existingLineIndex];
        const newQty = existing.quantity + input.quantity;
        updatedLines[existingLineIndex] = {
          ...existing,
          quantity: newQty,
          cost: {
            totalAmount: {
              amount: (parseFloat(existing.merchandise.price.amount) * newQty).toFixed(2),
              currencyCode: existing.merchandise.price.currencyCode,
            },
          },
        };
      } else {
        let foundProduct: Product | undefined;
        let foundVariant: Product["variants"][0] | undefined;

        for (const prod of mockProducts) {
          const v = prod.variants.find((variant) => variant.id === input.merchandiseId);
          if (v) {
            foundProduct = prod;
            foundVariant = v;
            break;
          }
        }

        if (foundProduct && foundVariant) {
          updatedLines.push({
            id: "line-" + Math.random().toString(36).substring(2, 9),
            quantity: input.quantity,
            merchandise: {
              id: foundVariant.id,
              title: foundVariant.title,
              selectedOptions: foundVariant.selectedOptions,
              product: {
                id: foundProduct.id,
                handle: foundProduct.handle,
                title: foundProduct.title,
                featuredImage: foundProduct.featuredImage,
              },
              price: foundVariant.price,
            },
            cost: {
              totalAmount: {
                amount: (parseFloat(foundVariant.price.amount) * input.quantity).toFixed(2),
                currencyCode: foundVariant.price.currencyCode,
              },
            },
          });
        }
      }
    }

    const totals = calculateCartTotals(updatedLines);
    const updatedCart: Cart = {
      ...cart,
      lines: updatedLines,
      totalQuantity: totals.totalQuantity,
      cost: {
        subtotalAmount: { amount: totals.subtotal, currencyCode: "USD" },
        totalAmount: { amount: totals.subtotal, currencyCode: "USD" },
      },
    };

    mockCarts.set(cartId, updatedCart);
    return updatedCart;
  },

  async updateCartLines(cartId: string, lines: CartLineUpdateInput[]): Promise<Cart> {
    const cart = mockCarts.get(cartId);
    if (!cart) throw new Error(`Cart ${cartId} not found`);

    let updatedLines = [...cart.lines];

    for (const update of lines) {
      if (update.quantity <= 0) {
        updatedLines = updatedLines.filter((l) => l.id !== update.id);
      } else {
        const lineIdx = updatedLines.findIndex((l) => l.id === update.id);
        if (lineIdx > -1) {
          const target = updatedLines[lineIdx];
          updatedLines[lineIdx] = {
            ...target,
            quantity: update.quantity,
            cost: {
              totalAmount: {
                amount: (parseFloat(target.merchandise.price.amount) * update.quantity).toFixed(2),
                currencyCode: target.merchandise.price.currencyCode,
              },
            },
          };
        }
      }
    }

    const totals = calculateCartTotals(updatedLines);
    const updatedCart: Cart = {
      ...cart,
      lines: updatedLines,
      totalQuantity: totals.totalQuantity,
      cost: {
        subtotalAmount: { amount: totals.subtotal, currencyCode: "USD" },
        totalAmount: { amount: totals.subtotal, currencyCode: "USD" },
      },
    };

    mockCarts.set(cartId, updatedCart);
    return updatedCart;
  },

  async removeCartLines(cartId: string, lineIds: string[]): Promise<Cart> {
    const cart = mockCarts.get(cartId);
    if (!cart) throw new Error(`Cart ${cartId} not found`);

    const updatedLines = cart.lines.filter((line) => !lineIds.includes(line.id));
    const totals = calculateCartTotals(updatedLines);
    const updatedCart: Cart = {
      ...cart,
      lines: updatedLines,
      totalQuantity: totals.totalQuantity,
      cost: {
        subtotalAmount: { amount: totals.subtotal, currencyCode: "USD" },
        totalAmount: { amount: totals.subtotal, currencyCode: "USD" },
      },
    };

    mockCarts.set(cartId, updatedCart);
    return updatedCart;
  },
};
