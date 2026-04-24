"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { CATEGORIES, PRODUCTS } from "@/data"; 
import Link from "next/link";

export default function ProductGrid() {
  const [activeTab, setActiveTab] = useState("popular");
  
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => product.category === activeTab);
  }, [activeTab]);

  return (
    <section className="bg-black text-white py-16 px-4 md:px-10 font-sans overflow-hidden">
      <h2 className="text-4xl md:text-5xl font-black text-center uppercase mb-12 italic tracking-tighter">
        Shop By Categories
      </h2>

      {/* --- TABS --- */}
      <div className="flex flex-wrap justify-center gap-1 mb-16">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`relative flex flex-col items-center justify-center w-32 h-32 md:w-40 md:h-40 transition-all duration-300 ${
                activeTab === cat.id ? "bg-[#FF0000]" : "bg-[#2A2A2A] hover:bg-[#333333]"
              }`}
            >
              <div className={`mb-2 transition-all duration-500 ${
                activeTab === cat.id ? "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.7)] scale-110" : "text-zinc-400"
              }`}>
                <Icon className="w-8 h-8" />
              </div>
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest text-center px-2 italic leading-tight">
                {cat.name}
              </span>
              {activeTab === cat.id && (
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-[#FF0000] z-20"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* --- GRID FILTRÉE (CARTES EN LIENS) --- */}
      <div key={activeTab} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mb-16">
        {filteredProducts.map((product) => (
          <Link 
            href={`/products/${product.id}`} // Lien vers la page dynamique
            key={product.id} 
            className="group flex flex-col items-center"
          >
            {/* Conteneur Image */}
            <div className="relative w-full aspect-square bg-zinc-900 mb-6 overflow-hidden border border-transparent group-hover:border-red-600 transition-colors duration-300">
              <Image
                src={product.img}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Titre Produit */}
            <h3 className="text-center text-[14px] font-bold uppercase tracking-tight leading-snug h-14 mb-6 px-4 italic group-hover:text-red-500 transition-colors">
              {product.name}
            </h3>
            
            {/* Bouton stylisé (est maintenant un simple div visuel car le parent est un Link) */}
            <div className="relative group/btn transform transition-transform active:scale-95">
              <div className="bg-gradient-to-r from-[#FF1111] to-[#FF4444] px-12 py-3 -skew-x-[15deg] shadow-[4px_4px_0px_rgba(0,0,0,0.4)] group-hover:shadow-none group-hover:translate-x-1 group-hover:translate-y-1 transition-all">
                <span className="inline-block skew-x-[15deg] text-white font-black italic uppercase text-xl tracking-tighter">
                  Shop Now
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* --- BOUTON VIEW ALL --- */}
      <div className="flex justify-center">
        <Link 
            href="/collections/all" 
            className="group relative border-2 border-zinc-800 px-20 py-5 overflow-hidden transition-all hover:border-white inline-block"
        >
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative z-10 text-xl font-black uppercase italic tracking-[0.2em] group-hover:text-black transition-colors">
              View All
            </span>
        </Link>
      </div>
    </section>
  );
}