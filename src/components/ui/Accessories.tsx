"use client";

import Image from "next/image";
import { ACCESSORIES } from "@/data";

export default function Accessories() {
  return (
    <section className="bg-black py-24 px-4 md:px-10">
      <div className="max-w-7xl mx-auto text-center">
        
        <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white mb-20">
          ACCESSORIES
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACCESSORIES.map((acc) => (
            <div 
              key={acc.id}
              className="group relative bg-[#0D0D0D] overflow-hidden rounded-sm transition-all duration-500"
            >
              {/* Conteneur Image avec l'opacité de couleur vive */}
              <div className="relative w-full aspect-square overflow-hidden">
                <Image 
                  src={acc.img} 
                  alt={acc.name} 
                  fill 
                  className="object-cover transition-transform duration-[2s] group-hover:scale-110 opacity-60 group-hover:opacity-100"
                />
                
                {/* 1. L'Overlay de couleur vive (Rouge SIKK à 30% par défaut) */}
                <div className="absolute inset-0 bg-[#FF0000]/30 mix-blend-overlay group-hover:bg-transparent transition-all duration-700" />
                
                {/* 2. Propagation douce de la couleur depuis le bas */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF0000]/80 via-[#FF0000]/20 to-transparent opacity-60 group-hover:opacity-0 transition-opacity duration-700" />
              </div>

              {/* Titre de l'accessoire */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] z-10 text-center">
                <div className="inline-block relative w-full">
                  <div className="absolute inset-0 bg-white -skew-x-[12deg] shadow-[0_0_20px_rgba(255,255,255,0.3)] group-hover:bg-[#FF0000] transition-all" />
                  <span className="relative z-10 inline-block skew-x-[12deg] py-3 text-xs font-black uppercase italic text-black tracking-[0.2em] group-hover:text-white transition-colors">
                    {acc.name}
                  </span>
                </div>
              </div>
              
              {/* Effet de bordure néon au survol */}
              <div className="absolute inset-0 border border-[#FF0000] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}