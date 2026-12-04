"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Product } from "../../lib/commerce/types";
import RunwayLookbook, { RunwayLook } from "../ui/runway-lookbook";
import { useCart } from "../../context/CartContext";

interface BestsellersCarouselProps {
  products: Product[];
}

export function BestsellersCarousel({ products }: BestsellersCarouselProps) {
  const router = useRouter();
  const { totalQuantity, openCart } = useCart();

  const bestsellers = products.filter((p) => p.tags.includes("bestseller"));
  const displayItems = bestsellers.length >= 4 ? bestsellers : products.slice(0, 6);

  const looks: RunwayLook[] = displayItems.map((product) => ({
    src: "/images/placeholder.png",
    alt: product.title,
    products: [
      {
        name: product.title,
        price: `$${Number(product.priceRange.minVariantPrice.amount).toLocaleString("en-US")}`,
        href: `/products/${product.handle}`,
        src: "/images/placeholder.png",
      },
    ],
  }));

  return (
    <section className="bg-zd-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8 text-center space-y-2">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-zd-black tracking-tight">
          Most Loved
        </h2>
        <p className="text-xs sm:text-sm text-zd-muted font-sans">
          Discover the styles everyone keeps coming back to.
        </p>
      </div>

      <div className="bg-zd-black">
        <RunwayLookbook
          looks={looks}
          height="85svh"
          brand="Zamaria Dzyns"
          tabs={[
            { label: "Most Loved", href: "/collections/bestsellers" },
            { label: "Sarees", href: "/collections/sarees" },
            { label: "Jewellery", href: "/collections/jewellery" },
          ]}
          activeTab={0}
          nav={[
            { label: "Ethnic Wear", href: "/collections/ethnic-wear" },
            { label: "Gowns", href: "/collections/gowns" },
            { label: "Sarees", href: "/collections/sarees" },
            { label: "Jewellery", href: "/collections/jewellery" },
          ]}
          activeNav={-1}
          title=""
          blurb=""
          ctaLabel="Shop the look"
          cartCount={totalQuantity}
          loop={false}
          scrollPerLook={0.45}
          fontSrc={null}
          onShopLook={(idx) => {
            const item = displayItems[idx];
            if (item) router.push(`/products/${item.handle}`);
          }}
          onNavigate={(target) => {
            if (target.kind === "cart") openCart();
            else if (target.kind === "wishlist") router.push("/wishlist");
            else if (target.kind === "search") router.push("/search");
            else if (target.kind === "login") router.push("/wishlist");
          }}
          ariaLabel="Most Loved Bestsellers Runway Lookbook"
        />
      </div>
    </section>
  );
}
