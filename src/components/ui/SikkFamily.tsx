"use client";

import { useState } from "react";
import Image from "next/image";
import { REVIEWS } from "@/data";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import { HiArrowLongLeft, HiArrowLongRight } from "react-icons/hi2";

export default function SikkFamily() {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(REVIEWS.length / itemsPerPage);

  // Calcul des reviews à afficher pour la page actuelle
  const startIndex = currentPage * itemsPerPage;
  const visibleReviews = REVIEWS.slice(startIndex, startIndex + itemsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage(prev => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(prev => prev - 1);
  };

  return (
    <section className="bg-black py-24 px-4 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter text-white mb-2">
          SIKK FAMILY
        </h2>
        <p className="text-zinc-500 font-bold uppercase tracking-[0.4em] text-xs">
          What SIKK Riders have to say
        </p>
      </div>

      {/* Grille Masonry avec transition de fondu (Key unique pour reset l'animation au changement de page) */}
      <div 
        key={currentPage} 
        className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6 max-w-[1400px] mx-auto animate-in fade-in duration-700"
      >
        {visibleReviews.map((review) => (
          <div 
            key={review.id} 
            className="break-inside-avoid group relative bg-[#0D0D0D] border border-zinc-900 rounded-sm overflow-hidden transition-all duration-500 hover:border-zinc-700"
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
              <Image 
                src={review.img} 
                alt={review.name} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-80" />
            </div>

            <div className="p-6 relative">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-black uppercase italic text-sm text-white tracking-tighter">
                      {review.name}
                    </span>
                    <FaCheckCircle className="text-blue-500 text-[10px]" />
                  </div>
                  <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                    {review.date}
                  </span>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(review.stars)].map((_, i) => (
                    <FaStar key={i} className="text-[#FFD700] text-[10px]" />
                  ))}
                </div>
              </div>
              <p className="text-zinc-400 text-xs font-medium leading-relaxed italic">
                "{review.text}"
              </p>
            </div>
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF0000] transition-all duration-500 group-hover:w-full" />
          </div>
        ))}
      </div>

      {/* Navigation Bar - Pro & Minimalist */}
      <div className="max-w-7xl mx-auto mt-20 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-zinc-900 pt-10">
        
        {/* Indice de page style "Compteur de vitesse" */}
        <div className="flex items-end gap-2">
          <span className="text-4xl font-black italic text-white leading-none">
            0{currentPage + 1}
          </span>
          <div className="h-8 w-[1px] bg-zinc-800 rotate-12 mx-2" />
          <span className="text-sm font-bold text-zinc-600 uppercase tracking-widest pb-1">
            Page 0{totalPages}
          </span>
        </div>

        {/* Boutons de navigation */}
        <div className="flex gap-6 items-center">
          <button 
            onClick={prevPage}
            disabled={currentPage === 0}
            className="group flex items-center gap-3 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
          >
            <div className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-[#FF0000] group-hover:bg-[#FF0000]/5 transition-all">
              <HiArrowLongLeft className="text-2xl text-zinc-500 group-hover:text-white" />
            </div>
            <span className="hidden md:block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 group-hover:text-white">Previous</span>
          </button>

          <button 
            onClick={nextPage}
            disabled={currentPage === totalPages - 1}
            className="group flex items-center gap-3 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
          >
            <span className="hidden md:block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 group-hover:text-white">Next Crew</span>
            <div className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-[#FF0000] group-hover:bg-[#FF0000]/5 transition-all">
              <HiArrowLongRight className="text-2xl text-zinc-500 group-hover:text-white" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}