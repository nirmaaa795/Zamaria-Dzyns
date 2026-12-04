import { Product, Collection, Cart, CartLine, ProductVariant, Image } from "../types";

export interface ShopifyImage {
  url: string;
  altText?: string | null;
  width?: number;
  height?: number;
}

export interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}

export interface ShopifyProductVariantNode {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
  price: ShopifyMoney;
  compareAtPrice?: ShopifyMoney | null;
  sku?: string;
  image?: ShopifyImage | null;
}

export interface ShopifyProductNode {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml?: string;
  vendor: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  priceRange: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  };
  compareAtPriceRange?: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  } | null;
  featuredImage?: ShopifyImage | null;
  images: {
    edges: { node: ShopifyImage }[];
  };
  options: {
    id?: string;
    name: string;
    values: string[];
  }[];
  variants: {
    edges: { node: ShopifyProductVariantNode }[];
  };
}

export interface ShopifyCartNode {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: ShopifyMoney;
    totalAmount: ShopifyMoney;
    totalTaxAmount?: ShopifyMoney | null;
  };
  lines: {
    edges: {
      node: {
        id: string;
        quantity: number;
        cost: {
          totalAmount: ShopifyMoney;
        };
        merchandise: {
          id: string;
          title: string;
          selectedOptions: { name: string; value: string }[];
          price: ShopifyMoney;
          product: {
            id: string;
            handle: string;
            title: string;
            featuredImage?: ShopifyImage | null;
          };
        };
      };
    }[];
  };
}

export function mapShopifyProduct(node: ShopifyProductNode): Product {
  const images: Image[] = (node.images?.edges || []).map((e) => ({
    url: e.node.url,
    altText: e.node.altText,
    width: e.node.width,
    height: e.node.height,
  }));

  const featuredImage: Image = node.featuredImage
    ? {
        url: node.featuredImage.url,
        altText: node.featuredImage.altText,
        width: node.featuredImage.width,
        height: node.featuredImage.height,
      }
    : images[0] || {
        url: "/images/placeholder.jpg",
        altText: node.title,
      };

  const variants: ProductVariant[] = (node.variants?.edges || []).map((e) => ({
    id: e.node.id,
    title: e.node.title,
    availableForSale: e.node.availableForSale,
    selectedOptions: e.node.selectedOptions,
    price: e.node.price,
    compareAtPrice: e.node.compareAtPrice,
    sku: e.node.sku,
    image: e.node.image,
  }));

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    descriptionHtml: node.descriptionHtml,
    vendor: node.vendor,
    productType: node.productType,
    tags: node.tags || [],
    availableForSale: node.availableForSale,
    priceRange: node.priceRange,
    compareAtPriceRange: node.compareAtPriceRange,
    images: images.length > 0 ? images : [featuredImage],
    featuredImage,
    options: node.options || [],
    variants,
  };
}

export function mapShopifyCollection(node: {
  id: string;
  handle: string;
  title: string;
  description: string;
  image?: ShopifyImage | null;
}): Collection {
  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    image: node.image
      ? {
          url: node.image.url,
          altText: node.image.altText,
          width: node.image.width,
          height: node.image.height,
        }
      : null,
  };
}

export function mapShopifyCart(cart: ShopifyCartNode): Cart {
  const lines: CartLine[] = (cart.lines?.edges || []).map((edge) => {
    const node = edge.node;
    const defaultProductImage: Image = {
      url: node.merchandise.product.featuredImage?.url || "/images/placeholder.jpg",
      altText: node.merchandise.product.featuredImage?.altText || node.merchandise.product.title,
    };

    return {
      id: node.id,
      quantity: node.quantity,
      cost: {
        totalAmount: node.cost.totalAmount,
      },
      merchandise: {
        id: node.merchandise.id,
        title: node.merchandise.title,
        selectedOptions: node.merchandise.selectedOptions,
        price: node.merchandise.price,
        product: {
          id: node.merchandise.product.id,
          handle: node.merchandise.product.handle,
          title: node.merchandise.product.title,
          featuredImage: defaultProductImage,
        },
      },
    };
  });

  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    lines,
    totalQuantity: cart.totalQuantity,
    cost: {
      subtotalAmount: cart.cost.subtotalAmount,
      totalAmount: cart.cost.totalAmount,
      totalTaxAmount: cart.cost.totalTaxAmount,
    },
  };
}
