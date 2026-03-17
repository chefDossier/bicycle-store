// src/components/best-sellers/ProductCard.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

interface ProductProps {
  product: {
    id: number;
    name: string;
    img: string;
    price?: string; // On prévoit le prix s'il n'est pas dans ton objet
  };
}

export default function ProductCard({ product }: ProductProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="flex flex-col group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Conteneur Image avec bouton Quick View */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#0a0a0a] rounded-sm">
        <Image
          src={product.img}
          alt={product.name}
          fill
          className={`object-cover transition-transform duration-700 ease-out ${
            isHovered ? "scale-110" : "scale-100"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Bouton Quick View apparaissant au survol */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]"
        >
          <button className="bg-white text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors duration-300">
            Quick View
          </button>
        </motion.div>
      </div>

      {/* Infos Produit */}
      <div className="mt-6 space-y-2">
        <h3 className="text-[12px] md:text-[13px] font-bold text-white uppercase tracking-wider leading-snug min-h-[40px]">
          {product.name}
        </h3>
        <p className="text-zinc-500 text-[14px] font-medium tracking-tight">
          $1,099.99 {/* Valeur par défaut pour l'exemple */}
        </p>
      </div>
    </div>
  );
}