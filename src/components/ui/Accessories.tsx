"use client";

import { useState } from "react";
import Image from "next/image";
import { ACCESSORIES } from "@/data";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

interface AccessoriesProps {
  isFullPage?: boolean;
}

export default function Accessories({ isFullPage = false }: AccessoriesProps) {
  const ITEMS_PER_PAGE = isFullPage ? 16 : 4;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(ACCESSORIES.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleAccessories = ACCESSORIES.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    document.getElementById("accessories-title")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-black py-24 px-4 md:px-10 overflow-hidden border-t border-zinc-900">
      <div className="max-w-7xl mx-auto text-center">
        
        <div className="mb-20">
          <h2 
            id="accessories-title"
            className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white"
          >
            ACCESSORIES
          </h2>
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="wait">
            {visibleAccessories.map((acc, index) => (
              <motion.div 
                key={`${acc.id}-${currentPage}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="group relative bg-[#0D0D0D] overflow-hidden rounded-sm"
              >
                <div className="relative w-full aspect-square overflow-hidden">
                  <Image 
                    src={acc.img} 
                    alt={acc.name} 
                    fill 
                    className="object-cover transition-transform duration-[2s] group-hover:scale-110 opacity-60 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-[#FF0000]/30 mix-blend-overlay group-hover:bg-transparent transition-all duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FF0000]/80 via-[#FF0000]/20 to-transparent opacity-60 group-hover:opacity-0 transition-opacity duration-700" />
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] z-10 text-center">
                  <div className="inline-block relative w-full">
                    <div className="absolute inset-0 bg-white -skew-x-[12deg] shadow-[0_0_20px_rgba(255,255,255,0.3)] group-hover:bg-[#FF0000] transition-all" />
                    <span className="relative z-10 inline-block skew-x-[12deg] py-3 text-xs font-black uppercase italic text-black tracking-[0.2em] group-hover:text-white transition-colors">
                      {acc.name}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Navigation & Indice de page en dessous */}
        {isFullPage && totalPages > 1 && (
          <div className="mt-20 flex flex-col items-center gap-6">
            
            {/* Contrôles de navigation */}
            <div className="flex items-center gap-6">
              <button 
                onClick={() => goToPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-4 border border-zinc-800 rounded-full text-white hover:border-red-600 hover:text-red-600 disabled:opacity-10 disabled:cursor-not-allowed transition-all"
              >
                <HiChevronLeft size={24} />
              </button>

              <div className="flex gap-3">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToPage(i + 1)}
                    className={`h-1 transition-all duration-500 rounded-full ${
                      currentPage === i + 1 ? "bg-red-600 w-12" : "bg-zinc-800 w-6 hover:bg-zinc-600"
                    }`}
                  />
                ))}
              </div>

              <button 
                onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-4 border border-zinc-800 rounded-full text-white hover:border-red-600 hover:text-red-600 disabled:opacity-10 disabled:cursor-not-allowed transition-all"
              >
                <HiChevronRight size={24} />
              </button>
            </div>

            {/* Indice de page esthétique */}
            <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">
              <span className={currentPage === 1 ? "text-zinc-800" : "text-zinc-500"}>01</span>
              <div className="h-[1px] w-12 bg-zinc-900" />
              <span className="text-white text-xs">
                {currentPage.toString().padStart(2, '0')} / {totalPages.toString().padStart(2, '0')}
              </span>
              <div className="h-[1px] w-12 bg-zinc-900" />
              <span className={currentPage === totalPages ? "text-zinc-800" : "text-zinc-500"}>
                {totalPages.toString().padStart(2, '0')}
              </span>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}