import React from "react";
import { Product } from "../../lib/commerce/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  emptyMessage = "No pieces found in this selection.",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="py-20 text-center space-y-3 bg-zd-white border border-zd-border rounded-xs">
        <p className="font-serif text-xl text-zd-charcoal">{emptyMessage}</p>
        <p className="text-xs text-zd-muted">Try adjusting your filters or explore our latest arrivals.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
      {products.map((product, idx) => (
        <ProductCard key={product.id} product={product} priority={idx < 4} />
      ))}
    </div>
  );
}
