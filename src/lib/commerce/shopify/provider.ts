import {
  CommerceProvider,
  Product,
  Collection,
  Cart,
  CartLineInput,
  CartLineUpdateInput,
  GetProductsParams,
  PageInfo,
} from "../types";
import { shopifyFetch } from "./client";
import {
  GET_PRODUCTS_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
  GET_COLLECTIONS_QUERY,
  GET_COLLECTION_PRODUCTS_QUERY,
  SEARCH_PRODUCTS_QUERY,
  GET_CART_QUERY,
} from "./queries";
import {
  CART_CREATE_MUTATION,
  CART_LINES_ADD_MUTATION,
  CART_LINES_UPDATE_MUTATION,
  CART_LINES_REMOVE_MUTATION,
} from "./mutations";
import {
  mapShopifyProduct,
  mapShopifyCollection,
  mapShopifyCart,
  ShopifyProductNode,
  ShopifyCartNode,
  ShopifyImage,
} from "./mapper";

export const shopifyCommerceProvider: CommerceProvider = {
  async getProducts(params?: GetProductsParams): Promise<{ products: Product[]; pageInfo: PageInfo }> {
    if (params?.collection) {
      const response = await shopifyFetch<{
        collection: {
          products: {
            pageInfo: PageInfo;
            edges: { cursor: string; node: ShopifyProductNode }[];
          };
        } | null;
      }>({
        query: GET_COLLECTION_PRODUCTS_QUERY,
        variables: {
          handle: params.collection,
          first: params.limit || 20,
          after: params.cursor,
          reverse: params.reverse,
        },
        tags: ["products", `collection-${params.collection}`],
      });

      if (!response.data?.collection) {
        return {
          products: [],
          pageInfo: { hasNextPage: false, hasPreviousPage: false },
        };
      }

      const products = response.data.collection.products.edges.map((e) => mapShopifyProduct(e.node));
      return {
        products,
        pageInfo: response.data.collection.products.pageInfo,
      };
    }

    const response = await shopifyFetch<{
      products: {
        pageInfo: PageInfo;
        edges: { cursor: string; node: ShopifyProductNode }[];
      };
    }>({
      query: GET_PRODUCTS_QUERY,
      variables: {
        first: params?.limit || 20,
        after: params?.cursor,
        reverse: params?.reverse,
        query: params?.query,
      },
      tags: ["products"],
    });

    const products = (response.data?.products?.edges || []).map((e) => mapShopifyProduct(e.node));
    return {
      products,
      pageInfo: response.data?.products?.pageInfo || { hasNextPage: false, hasPreviousPage: false },
    };
  },

  async getProductByHandle(handle: string): Promise<Product | null> {
    const response = await shopifyFetch<{ product: ShopifyProductNode | null }>({
      query: GET_PRODUCT_BY_HANDLE_QUERY,
      variables: { handle },
      tags: [`product-${handle}`],
    });

    if (!response.data?.product) {
      return null;
    }

    return mapShopifyProduct(response.data.product);
  },

  async getCollections(): Promise<Collection[]> {
    const response = await shopifyFetch<{
      collections: {
        edges: {
          node: {
            id: string;
            handle: string;
            title: string;
            description: string;
            image?: ShopifyImage | null;
          };
        }[];
      };
    }>({
      query: GET_COLLECTIONS_QUERY,
      variables: { first: 50 },
      tags: ["collections"],
    });

    return (response.data?.collections?.edges || []).map((e) => mapShopifyCollection(e.node));
  },

  async getCollectionByHandle(handle: string): Promise<Collection | null> {
    const response = await shopifyFetch<{
      collection: {
        id: string;
        handle: string;
        title: string;
        description: string;
        image?: ShopifyImage | null;
      } | null;
    }>({
      query: GET_COLLECTION_PRODUCTS_QUERY,
      variables: { handle, first: 1 },
      tags: [`collection-${handle}`],
    });

    if (!response.data?.collection) {
      return null;
    }

    return mapShopifyCollection(response.data.collection);
  },

  async searchProducts(query: string, limit: number = 8): Promise<Product[]> {
    if (!query.trim()) return [];

    const response = await shopifyFetch<{
      search: {
        edges: {
          node: ShopifyProductNode;
        }[];
      };
    }>({
      query: SEARCH_PRODUCTS_QUERY,
      variables: { query, first: limit },
    });

    return (response.data?.search?.edges || []).map((e) => mapShopifyProduct(e.node));
  },

  async createCart(lines: CartLineInput[] = []): Promise<Cart> {
    const formattedLines = lines.map((l) => ({
      merchandiseId: l.merchandiseId,
      quantity: l.quantity,
    }));

    const response = await shopifyFetch<{
      cartCreate: {
        cart: ShopifyCartNode;
        userErrors: { field: string; message: string }[];
      };
    }>({
      query: CART_CREATE_MUTATION,
      variables: {
        input: {
          lines: formattedLines,
        },
      },
      cache: "no-store",
    });

    if (response.data?.cartCreate?.userErrors?.length > 0) {
      throw new Error(response.data.cartCreate.userErrors[0].message);
    }

    return mapShopifyCart(response.data.cartCreate.cart);
  },

  async getCart(cartId: string): Promise<Cart | null> {
    const response = await shopifyFetch<{ cart: ShopifyCartNode | null }>({
      query: GET_CART_QUERY,
      variables: { id: cartId },
      cache: "no-store",
    });

    if (!response.data?.cart) {
      return null;
    }

    return mapShopifyCart(response.data.cart);
  },

  async addCartLines(cartId: string, lines: CartLineInput[]): Promise<Cart> {
    const response = await shopifyFetch<{
      cartLinesAdd: {
        cart: ShopifyCartNode;
        userErrors: { field: string; message: string }[];
      };
    }>({
      query: CART_LINES_ADD_MUTATION,
      variables: { cartId, lines },
      cache: "no-store",
    });

    if (response.data?.cartLinesAdd?.userErrors?.length > 0) {
      throw new Error(response.data.cartLinesAdd.userErrors[0].message);
    }

    return mapShopifyCart(response.data.cartLinesAdd.cart);
  },

  async updateCartLines(cartId: string, lines: CartLineUpdateInput[]): Promise<Cart> {
    const response = await shopifyFetch<{
      cartLinesUpdate: {
        cart: ShopifyCartNode;
        userErrors: { field: string; message: string }[];
      };
    }>({
      query: CART_LINES_UPDATE_MUTATION,
      variables: { cartId, lines },
      cache: "no-store",
    });

    if (response.data?.cartLinesUpdate?.userErrors?.length > 0) {
      throw new Error(response.data.cartLinesUpdate.userErrors[0].message);
    }

    return mapShopifyCart(response.data.cartLinesUpdate.cart);
  },

  async removeCartLines(cartId: string, lineIds: string[]): Promise<Cart> {
    const response = await shopifyFetch<{
      cartLinesRemove: {
        cart: ShopifyCartNode;
        userErrors: { field: string; message: string }[];
      };
    }>({
      query: CART_LINES_REMOVE_MUTATION,
      variables: { cartId, lineIds },
      cache: "no-store",
    });

    if (response.data?.cartLinesRemove?.userErrors?.length > 0) {
      throw new Error(response.data.cartLinesRemove.userErrors[0].message);
    }

    return mapShopifyCart(response.data.cartLinesRemove.cart);
  },
};
