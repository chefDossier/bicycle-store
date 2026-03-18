"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link"; // Importation du Link pour la navigation

interface ProductProps {
  product: {
    id: number | string;
    name: string;
    img: string;
    price?: number;
  };
  onQuickView: () => void;
}

export default function ProductCard({ product, onQuickView }: ProductProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (!product) return null;

  const displayPrice = typeof product.price === "number"
    ? `$${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
    : "$1,099.99";

  return (
    /* Toute la carte est maintenant enveloppée dans un Link */
    <Link 
      href={`/products/${product.id}`}
      className="flex flex-col group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Conteneur Image avec bouton Quick View */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#0a0a0a] rounded-sm border border-white/5">
        <Image
          src={product.img}
          alt={product.name}
          fill
          className={`object-cover transition-transform duration-700 ease-out ${
            isHovered ? "scale-110" : "scale-100"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Overlay avec bouton Quick View */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px] z-10"
        >
          {/* Le bouton "Quick View" doit empêcher le Link parent de s'activer.
            On utilise e.preventDefault() pour stopper la navigation.
          */}
          <button 
            onClick={(e) => {
              e.preventDefault(); // EMPÊCHE LA REDIRECTION DU LIEN
              e.stopPropagation(); // EMPÊCHE LA PROPAGATION DE L'ÉVÉNEMENT
              onQuickView();
            }}
            className="bg-white text-black px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors duration-300 cursor-pointer pointer-events-auto"
          >
            Quick View
          </button>
        </motion.div>
      </div>

      {/* Infos Produit */}
      <div className="mt-6 space-y-2">
        <h3 className="text-[12px] md:text-[13px] font-bold text-white uppercase tracking-wider leading-snug min-h-[40px] group-hover:text-red-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-zinc-500 text-[14px] font-medium tracking-tight">
          {displayPrice}
        </p>
      </div>
    </Link>
  );
}