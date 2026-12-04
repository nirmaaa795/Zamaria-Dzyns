export interface ShopifyConfig {
  domain: string;
  storefrontAccessToken: string;
  apiVersion: string;
}

export function getShopifyConfig(): ShopifyConfig {
  const domain = process.env.SHOPIFY_STORE_DOMAIN || "";
  const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";
  const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION || "2025-01";

  return {
    domain,
    storefrontAccessToken,
    apiVersion,
  };
}

export async function shopifyFetch<T>({
  query,
  variables,
  cache = "force-cache",
  tags,
}: {
  query: string;
  variables?: Record<string, unknown>;
  cache?: RequestCache;
  tags?: string[];
}): Promise<{ data: T; errors?: Array<{ message: string }> }> {
  const config = getShopifyConfig();

  if (!config.domain || !config.storefrontAccessToken) {
    throw new Error(
      "Shopify configuration missing. Please ensure SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN are set in .env"
    );
  }

  const endpoint = `https://${config.domain}/api/${config.apiVersion}/graphql.json`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": config.storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
      cache,
      next: tags ? { tags } : undefined,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Shopify API error (${response.status}): ${errorText}`);
    }

    const json = await response.json();
    return json;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Unknown error while executing Shopify GraphQL fetch");
  }
}
