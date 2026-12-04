import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { commerce } from "../../../lib/commerce";
import { ProductDetailView } from "../../../components/products/ProductDetailView";

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = await commerce.getProductByHandle(handle);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: `${product.title} | Zamaria Dzyns`,
      description: product.description,
      images: [
        {
          url: product.featuredImage.url,
          alt: product.title,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  const { products } = await commerce.getProducts({ limit: 50 });
  return products.map((prod) => ({ handle: prod.handle }));
}

export const revalidate = 60;

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const [product, { products: allProducts }] = await Promise.all([
    commerce.getProductByHandle(handle),
    commerce.getProducts({ limit: 12 }),
  ]);

  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts.filter((p) => p.id !== product.id);

  return (
    <ProductDetailView product={product} relatedProducts={relatedProducts} />
  );
}
