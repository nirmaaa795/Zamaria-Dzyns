import React, { Suspense } from "react";
import { Metadata } from "next";
import { SearchClient } from "./SearchClient";

export const metadata: Metadata = {
  title: "Search the Catalogue",
  description: "Search for dresses, jewellery, coordinates and ensembles at Zamaria Dzyns.",
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs">Loading search...</div>}>
      <SearchClient />
    </Suspense>
  );
}
