"use client";

import { FEATURES } from "@/data";
import { FaStar } from "react-icons/fa";

export default function Features() {
  return (
    <section className="bg-black text-white py-24 px-4 md:px-10">
      <div className="max-w-7xl mx-auto text-center">
        {/* Titres principaux */}
        <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-3">
          All Our Bikes Include
        </h2>
        <p className="text-zinc-500 font-bold uppercase tracking-[0.5em] text-[10px] md:text-xs mb-16">
          Next Day Shipping
        </p>

        {/* Grille avec espacement augmenté (gap-8) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.id}
                className="group relative flex flex-col items-center justify-center p-10 
                           bg-[#111111] border border-white/5 rounded-sm
                           transition-all duration-500 hover:bg-[#1A1A1A] hover:border-white/20
                           shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                {/* Icône avec couleur plus vive au survol */}
                <div className="mb-6 text-zinc-500 group-hover:text-[#FF0000] transition-all duration-500 
                                group-hover:drop-shadow-[0_0_20px_rgba(255,0,0,0.3)] group-hover:scale-110">
                  <Icon className="w-12 h-12" />
                </div>

                {/* Texte de la feature - Taille augmentée pour l'équilibre */}
                <span className="text-[13px] md:text-sm font-black uppercase italic tracking-widest 
                                 text-center leading-tight max-w-[130px]">
                  {feature.title}
                </span>

                {/* Étoiles pour la partie Reviews */}
                {feature.rating && (
                  <div className="flex gap-1 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="text-[#FFD700] w-3.5 h-3.5 drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]" />
                    ))}
                  </div>
                )}
                
                {/* Barre décorative rouge signature */}
                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#FF0000] transition-all duration-500 group-hover:w-full"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}