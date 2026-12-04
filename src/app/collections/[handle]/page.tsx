import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { commerce } from "../../../lib/commerce";
import { CatalogView } from "../../../components/collections/CatalogView";

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { handle } = await params;
  const collection = await commerce.getCollectionByHandle(handle);

  if (!collection) {
    return {
      title: "Collection Not Found",
    };
  }

  return {
    title: `${collection.title} Collection`,
    description: collection.description,
  };
}

export async function generateStaticParams() {
  const collections = await commerce.getCollections();
  return collections.map((col) => ({ handle: col.handle }));
}

export const revalidate = 60;

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { handle } = await params;
  const [collection, { products }, allCollections] = await Promise.all([
    commerce.getCollectionByHandle(handle),
    commerce.getProducts({ collection: handle, limit: 50 }),
    commerce.getCollections(),
  ]);

  if (!collection) {
    notFound();
  }

  return (
    <CatalogView
      initialProducts={products}
      collections={allCollections}
      currentCollection={collection}
      pageTitle={collection.title}
      pageDescription={collection.description}
    />
  );
}
