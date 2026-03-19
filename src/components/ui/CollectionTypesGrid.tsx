"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

export interface CollectionTypeItem {
  id: string | number;
  name: string;
  img: string;
  link: string;
}

interface CollectionTypeGridProps {
  title?: string;
  items: CollectionTypeItem[];
  limit?: boolean; 
  viewAllLink?: string;
}

export default function CollectionTypeGrid({ 
  title = "Catalog", 
  items, 
  limit = false,
  viewAllLink = "/products"
}: CollectionTypeGridProps) {
  // --- FIX HYDRATION ---
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Si limit est true, on affiche uniquement les 4 premiers
  const displayedItems = limit ? items.slice(0, 4) : items;

  const imageHoverVariants: Variants = {
    hover: { 
      scale: 1.08, 
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } 
    },
    initial: { scale: 1 }
  };

  const badgeHoverVariants: Variants = {
    hover: { 
      backgroundColor: "#FF0000",
      y: -8,
      scale: 1.05,
      transition: { duration: 0.3, ease: "easeOut" }
    },
    initial: { 
      backgroundColor: "rgba(0,0,0,0.85)",
      y: 0,
      scale: 1,
      transition: { duration: 0.3 }
    }
  };

  // Empêche le rendu désynchronisé entre serveur et client
  if (!isMounted) {
    return null; // Ou un simple conteneur vide avec la même hauteur
  }

  return (
    <section className="w-full bg-black py-20 px-6 md:px-10 font-sans">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header : Titre & Bouton de navigation */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <h1 className="text-white text-4xl md:text-6xl font-black uppercase tracking-[0.1em] italic">
            {title}
          </h1>

          {limit && (
            <Link 
              href={viewAllLink} 
              className="group flex items-center gap-4 text-zinc-500 hover:text-white transition-all duration-300 cursor-pointer"
            >
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">View All Products</span>
              <div className="relative w-12 h-[2px] bg-zinc-800 overflow-hidden">
                <div className="absolute inset-0 bg-red-600 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
              </div>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedItems.map((item) => (
            <Link 
              key={item.id} 
              href={item.link} 
              className="group outline-none cursor-pointer"
            >
              <motion.div
                initial="initial"
                whileHover="hover"
                animate="initial"
                className="relative aspect-[1/1.1] border-2 border-zinc-900 overflow-hidden rounded-xl bg-zinc-950 transition-colors duration-500 group-hover:border-red-600/40"
              >
                {/* Image */}
                <motion.div variants={imageHoverVariants} className="w-full h-full">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover transition-opacity duration-500 group-hover:opacity-75"
                    sizes="(max-w-768px) 100vw, 25vw"
                  />
                </motion.div>

                {/* Overlay constant pour le contraste */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-70" />

                {/* Badge Nom */}
                <div className="absolute inset-x-0 bottom-8 flex justify-center px-4 z-20 pointer-events-none">
                  <motion.div
                    variants={badgeHoverVariants}
                    className="px-6 py-3 rounded-md border border-white/5 shadow-2xl backdrop-blur-md"
                  >
                    <span className="text-white text-[11px] font-black uppercase tracking-[0.25em] text-center block">
                      {item.name}
                    </span>
                  </motion.div>
                </div>

                {/* Glow subtil au hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none shadow-[inset_0_0_50px_rgba(220,38,38,0.2)]" />
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}