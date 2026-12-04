import React from "react";
import ProductsBanner from "../components/products/ProductsBanner";
import ProductsGrid from "../components/products/ProductsGrid";
import { PRODUCTS } from "../data/productsData";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#070708] text-white">
      {/* Banner */}
      <ProductsBanner />

      {/* Grid Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ProductsGrid products={PRODUCTS} />
      </main>
    </div>
  );
}
