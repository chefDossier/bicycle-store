"use client";

import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import CollectionHero from "@/components/best-sellers/BestSellersHero";
import ProductGrid from "@/components/best-sellers/products/ProductGrid";
import Accessories from "@/components/ui/Accessories";

export default function BestSellersPage() {
  return (
    <div className="bg-black min-h-screen">
      <CollectionHero 
        title="Best Sellers" 
        imageSrc="/images/bicycles/bike-hero.png" 
        />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        <ProductGrid />
        
        {/* Section Accessories avec Link */}
        <div className="mt-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div className="h-[1px] flex-1 bg-zinc-900 hidden md:block mb-3" />
            
            <Link 
              href="/collections/accessories"
              className="group flex items-center gap-4 px-6 py-3 border border-zinc-800 rounded-full hover:border-red-600 transition-all duration-500"
            >
              <span className="text-zinc-500 group-hover:text-white text-[10px] font-black uppercase tracking-[0.3em] transition-colors">
                View All Collection
              </span>
              <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-red-600 transition-colors">
                <HiArrowRight className="text-white text-sm transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>

          {/* Appel standard (Affiche 4 par défaut) */}
          <Accessories />
        </div>
      </div>
    </div>
  );
}