"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Product, Collection } from "../../lib/commerce/types";
import { ProductCard } from "../products/ProductCard";
import { FilterIcon, CloseIcon, ChevronDownIcon } from "../icons";

interface CatalogViewProps {
  initialProducts: Product[];
  collections: Collection[];
  currentCollection?: Collection | null;
  pageTitle?: string;
  pageDescription?: string;
}

export function CatalogView({
  initialProducts,
  collections,
  currentCollection,
  pageTitle = "All Pieces",
  pageDescription = "Explore the curated catalogue of handcrafted sarees, fine jewellery, dresses, and modern separates.",
}: CatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    currentCollection?.handle || "all"
  );
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Category / Collection Filter
    if (selectedCategory !== "all") {
      const cat = selectedCategory.toLowerCase();
      if (cat === "sarees") {
        result = result.filter((p) => p.productType.toLowerCase() === "sarees");
      } else if (cat === "jewellery") {
        result = result.filter((p) => p.productType.toLowerCase() === "jewellery");
      } else if (cat === "dresses") {
        result = result.filter((p) => p.productType.toLowerCase() === "dresses");
      } else if (cat === "clothing") {
        result = result.filter((p) => p.productType.toLowerCase() === "clothing");
      } else if (cat === "bestsellers") {
        result = result.filter((p) => p.tags.includes("bestseller"));
      }
    }

    // Price Range Filter
    if (selectedPriceRange !== "all") {
      result = result.filter((p) => {
        const price = parseFloat(p.priceRange.minVariantPrice.amount);
        if (selectedPriceRange === "under-200") return price < 200;
        if (selectedPriceRange === "200-350") return price >= 200 && price <= 350;
        if (selectedPriceRange === "350-1000") return price > 350 && price <= 1000;
        return true;
      });
    }

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => parseFloat(a.priceRange.minVariantPrice.amount) - parseFloat(b.priceRange.minVariantPrice.amount));
    } else if (sortBy === "price-high") {
      result.sort((a, b) => parseFloat(b.priceRange.minVariantPrice.amount) - parseFloat(a.priceRange.minVariantPrice.amount));
    } else if (sortBy === "bestselling") {
      result.sort((a, b) => (b.tags.includes("bestseller") ? 1 : 0) - (a.tags.includes("bestseller") ? 1 : 0));
    } else if (sortBy === "title-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [initialProducts, selectedCategory, selectedPriceRange, sortBy]);

  const activeFilterCount =
    (selectedCategory !== "all" ? 1 : 0) + (selectedPriceRange !== "all" ? 1 : 0);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedPriceRange("all");
    setSortBy("featured");
  };

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  return (
    <div className="bg-zd-ivory min-h-screen">
      {/* Header Banner */}
      <div className="bg-zd-white border-b border-zd-border py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <nav className="text-[10px] uppercase tracking-[0.25em] text-zd-muted flex items-center justify-center gap-2 font-sans font-medium">
            <Link href="/" className="hover:text-zd-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-zd-black">{currentCollection?.title || "Boutique"}</span>
          </nav>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-zd-black">
            {currentCollection?.title || pageTitle}
          </h1>
          <p className="text-xs sm:text-sm text-zd-muted max-w-xl mx-auto font-sans">
            {currentCollection?.description || pageDescription}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zd-border">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-zd-white border border-zd-border rounded-xs text-xs uppercase tracking-wider font-medium text-zd-black"
            >
              <FilterIcon className="w-4 h-4 text-zd-gold" />
              <span>Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
            </button>

            <span className="text-xs text-zd-muted font-sans">
              Showing <span className="font-semibold text-zd-black">{displayedProducts.length}</span> of {filteredProducts.length} pieces
            </span>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-zd-muted uppercase tracking-[0.2em] hidden sm:inline-block">
              Sort by:
            </span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-zd-white border border-zd-border rounded-xs px-3 py-2 pr-8 text-xs text-zd-black font-medium focus:outline-none focus:border-zd-gold cursor-pointer"
              >
                <option value="featured">Featured Curations</option>
                <option value="bestselling">Most Loved</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="title-asc">Alphabetical: A to Z</option>
              </select>
              <ChevronDownIcon className="w-3.5 h-3.5 text-zd-muted absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Main Grid & Desktop Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block space-y-6">
            <div className="bg-zd-white p-5 border border-zd-border rounded-xs space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zd-black border-b border-zd-border pb-2">
                Departments
              </h3>
              <div className="space-y-1.5 text-xs">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`block w-full text-left py-1 transition-colors ${
                    selectedCategory === "all" ? "text-zd-gold font-bold" : "text-zd-charcoal hover:text-zd-gold"
                  }`}
                >
                  All Collections ({initialProducts.length})
                </button>
                <button
                  onClick={() => setSelectedCategory("clothing")}
                  className={`block w-full text-left py-1 transition-colors ${
                    selectedCategory === "clothing" ? "text-zd-gold font-bold" : "text-zd-charcoal hover:text-zd-gold"
                  }`}
                >
                  Ethnic Wear
                </button>
                <button
                  onClick={() => setSelectedCategory("dresses")}
                  className={`block w-full text-left py-1 transition-colors ${
                    selectedCategory === "dresses" ? "text-zd-gold font-bold" : "text-zd-charcoal hover:text-zd-gold"
                  }`}
                >
                  Gown
                </button>
                <button
                  onClick={() => setSelectedCategory("sarees")}
                  className={`block w-full text-left py-1 transition-colors ${
                    selectedCategory === "sarees" ? "text-zd-gold font-bold" : "text-zd-charcoal hover:text-zd-gold"
                  }`}
                >
                  Sarees
                </button>
                <button
                  onClick={() => setSelectedCategory("jewellery")}
                  className={`block w-full text-left py-1 transition-colors ${
                    selectedCategory === "jewellery" ? "text-zd-gold font-bold" : "text-zd-charcoal hover:text-zd-gold"
                  }`}
                >
                  Jewellery
                </button>
              </div>
            </div>

            <div className="bg-zd-white p-5 border border-zd-border rounded-xs space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zd-black border-b border-zd-border pb-2">
                Price (USD)
              </h3>
              <div className="space-y-2 text-xs text-zd-charcoal">
                {[
                  { id: "all", label: "All Prices" },
                  { id: "under-200", label: "Under $200" },
                  { id: "200-350", label: "$200 — $350" },
                  { id: "350-1000", label: "Over $350" },
                ].map((item) => (
                  <label key={item.id} className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="radio"
                      name="catalog-price"
                      checked={selectedPriceRange === item.id}
                      onChange={() => setSelectedPriceRange(item.id)}
                      className="text-zd-gold focus:ring-zd-gold"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="lg:col-span-3 space-y-8">
            {displayedProducts.length === 0 ? (
              <div className="bg-zd-white p-12 text-center border border-zd-border rounded-xs space-y-3">
                <p className="font-serif text-2xl text-zd-black">No pieces match your criteria</p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2 bg-zd-black text-zd-ivory text-xs uppercase tracking-wider font-semibold hover:bg-zd-gold hover:text-zd-black"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {hasMore && (
              <div className="text-center pt-4">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="px-8 py-3 bg-zd-white border border-zd-border text-xs uppercase tracking-widest font-semibold text-zd-black hover:border-zd-gold hover:text-zd-gold transition-colors shadow-xs"
                >
                  Load More Pieces
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
