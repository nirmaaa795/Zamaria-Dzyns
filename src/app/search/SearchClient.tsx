"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { commerce } from "../../lib/commerce";
import { Product } from "../../lib/commerce/types";
import { ProductCard } from "../../components/products/ProductCard";
import { SearchIcon, CloseIcon } from "../../components/icons";

export function SearchClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function performSearch() {
      if (!query.trim()) {
        const { products } = await commerce.getProducts({ limit: 12 });
        setResults(products);
        return;
      }

      setIsLoading(true);
      try {
        const items = await commerce.searchProducts(query, 20);
        setResults(items);
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        setIsLoading(false);
      }
    }

    performSearch();
  }, [query]);

  return (
    <div className="bg-zd-ivory min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-zd-gold font-semibold">
            Catalogue Search
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-zd-black">
            Search Zamaria Dzyns
          </h1>

          {/* Search Input Box */}
          <div className="relative flex items-center">
            <SearchIcon className="w-5 h-5 text-zd-gold absolute left-4 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              className="w-full pl-12 pr-10 py-3.5 bg-zd-white border border-zd-border rounded-xs text-sm text-zd-black focus:outline-none focus:border-zd-gold shadow-xs"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 p-1 text-zd-muted hover:text-zd-black"
                aria-label="Clear search"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-zd-border">
            <span className="text-xs uppercase tracking-wider text-zd-muted">
              {isLoading
                ? "Searching..."
                : query
                  ? `${results.length} Pieces Found for "${query}"`
                  : `Suggested Pieces (${results.length})`}
            </span>
          </div>

          <div className="pt-6">
            {results.length === 0 && !isLoading ? (
              <div className="bg-zd-white p-12 text-center border border-zd-border rounded-xs space-y-2">
                <p className="font-serif text-xl text-zd-black">No pieces matched your search</p>
                <p className="text-xs text-zd-muted">
                  Try broader terms like &quot;Gown&quot;, &quot;Jewellery&quot;, &quot;Silk&quot;, or &quot;Polki&quot;
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
