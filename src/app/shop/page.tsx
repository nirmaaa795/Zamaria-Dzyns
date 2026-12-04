import React from "react";
import { Metadata } from "next";
import { commerce } from "../../lib/commerce";
import { CatalogView } from "../../components/collections/CatalogView";

export const metadata: Metadata = {
  title: "Shop All Collections & Jewellery",
  description:
    "Browse the full Zamaria Dzyns fashion catalogue: embroidered evening gowns, polki bridal chokers, temple kadas, and tailored separates.",
};

export const revalidate = 60;

export default async function ShopPage() {
  const [{ products }, collections] = await Promise.all([
    commerce.getProducts({ limit: 50 }),
    commerce.getCollections(),
  ]);

  return (
    <CatalogView
      initialProducts={products}
      collections={collections}
      pageTitle="The Boutique Catalogue"
      pageDescription="Explore the full Zamaria Dzyns collection of handcrafted occasionwear, heritage fine jewellery, and tailored ready-to-wear."
    />
  );
}
