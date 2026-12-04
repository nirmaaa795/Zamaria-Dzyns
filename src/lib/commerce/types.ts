export interface Money {
  amount: string;
  currencyCode: string;
}

export interface Image {
  url: string;
  altText?: string | null;
  width?: number;
  height?: number;
  aspectRatio?: "3/4" | "4/5" | "16/9" | "1/1" | "4/3" | "2/3";
}

export interface ProductOption {
  id?: string;
  name: string;
  values: string[];
}

export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
  price: Money;
  compareAtPrice?: Money | null;
  image?: Image | null;
  sku?: string;
  quantityAvailable?: number;
}

export interface SizeGuideRow {
  size: string;
  bust: string;
  waist: string;
  hips: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml?: string;
  vendor: string;
  productType: "Sarees" | "Jewellery" | "Dresses" | "Clothing" | string;
  tags: string[];
  availableForSale: boolean;
  priceRange: {
    minVariantPrice: Money;
    maxVariantPrice: Money;
  };
  compareAtPriceRange?: {
    minVariantPrice: Money;
    maxVariantPrice: Money;
  } | null;
  images: Image[];
  featuredImage: Image;
  options: ProductOption[];
  variants: ProductVariant[];
  rating?: {
    value: number;
    count: number;
  };
  details?: string[];
  sizeGuide?: SizeGuideRow[];
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image?: Image | null;
  productCount?: number;
}

export interface CartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    selectedOptions: { name: string; value: string }[];
    product: {
      id: string;
      handle: string;
      title: string;
      featuredImage: Image;
    };
    price: Money;
  };
  cost: {
    totalAmount: Money;
  };
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  lines: CartLine[];
  totalQuantity: number;
  cost: {
    subtotalAmount: Money;
    totalAmount: Money;
    totalTaxAmount?: Money | null;
  };
}

export interface CartLineInput {
  merchandiseId: string;
  quantity: number;
}

export interface CartLineUpdateInput {
  id: string;
  quantity: number;
}

export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string | null;
  endCursor?: string | null;
}

export interface GetProductsParams {
  collection?: string;
  sortKey?: "PRICE" | "CREATED_AT" | "BEST_SELLING" | "TITLE" | "MANUAL";
  reverse?: boolean;
  query?: string;
  limit?: number;
  cursor?: string;
  minPrice?: number;
  maxPrice?: number;
  productType?: string;
  size?: string;
  color?: string;
}

export interface CommerceProvider {
  getProducts(params?: GetProductsParams): Promise<{ products: Product[]; pageInfo: PageInfo }>;
  getProductByHandle(handle: string): Promise<Product | null>;
  getCollections(): Promise<Collection[]>;
  getCollectionByHandle(handle: string): Promise<Collection | null>;
  searchProducts(query: string, limit?: number): Promise<Product[]>;
  createCart(lines?: CartLineInput[]): Promise<Cart>;
  getCart(cartId: string): Promise<Cart | null>;
  addCartLines(cartId: string, lines: CartLineInput[]): Promise<Cart>;
  updateCartLines(cartId: string, lines: CartLineUpdateInput[]): Promise<Cart>;
  removeCartLines(cartId: string, lineIds: string[]): Promise<Cart>;
}
