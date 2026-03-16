"use client";

import Image from "next/image";
import { COMPARISON_BIKES } from "@/data";

export default function BikeComparison() {
  return (
    <section className="bg-black py-24 px-4 md:px-10">
      <h2 className="text-4xl md:text-5xl font-black text-center uppercase italic tracking-tighter text-white mb-20">
        Which Bike Is <span className="text-[#FF0000]">For Me?</span>
      </h2>

      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {COMPARISON_BIKES.map((bike) => {
          // Logique de classes dynamique selon le thème
          const themeClasses = {
            red: "bg-[#FF0000] text-white border-zinc-800",
            white: "bg-white text-black border-zinc-800",
            dark: "bg-[#1A1A1A] text-white border-zinc-800"
          };

          const badgeClasses = {
            red: "bg-white text-[#FF0000]",
            white: "bg-[#FF0000] text-white",
            dark: "bg-[#FF0000] text-white"
          };

          const buttonClasses = {
            red: "bg-white text-black hover:bg-zinc-200",
            white: "bg-black text-white hover:bg-[#FF0000]",
            dark: "bg-[#FF0000] text-white hover:bg-white hover:text-black"
          };

          return (
            <div 
              key={bike.id}
              className={`relative flex flex-col lg:flex-row items-stretch overflow-hidden group transition-all duration-500 border-2 hover:scale-[1.02] shadow-2xl ${themeClasses[bike.theme as keyof typeof themeClasses]}`}
            >
              {/* Section Image */}
              <div className="relative w-full lg:w-1/3 h-[350px] lg:h-auto overflow-hidden">
                <Image 
                  src={bike.img} 
                  alt={bike.model} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out"
                />
                {/* Overlay de finition */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Grille Technique */}
              <div className="flex-1 p-8 md:p-12 grid grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-8 relative">
                
                <div className="col-span-2 md:col-span-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Model</p>
                  <p className="font-black italic uppercase text-base leading-tight tracking-tighter">{bike.model}</p>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Speed</p>
                  <p className="text-4xl font-black italic">{bike.speed}</p>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Frame</p>
                  <p className="text-xl font-black italic uppercase">{bike.frame}</p>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Tire Width</p>
                  <p className="text-4xl font-black italic underline decoration-[#FF0000] decoration-4 underline-offset-8">{bike.tireWidth}</p>
                </div>

                <div className="flex flex-col justify-center">
                  <div className={`inline-block px-5 py-2 rounded-sm font-black uppercase italic text-[11px] tracking-[0.15em] mb-2 self-start transform -rotate-2 ${badgeClasses[bike.theme as keyof typeof badgeClasses]}`}>
                    Best For
                  </div>
                  <p className="font-bold uppercase text-sm tracking-tight">{bike.bestFor}</p>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Price</p>
                  <p className="text-4xl font-black italic tracking-tighter">${bike.price}</p>
                </div>

                {/* Footer de la carte */}
                <div className="col-span-2 flex flex-col md:flex-row md:items-end justify-between gap-8 pt-8 mt-4 border-t border-current/10">
                  <div className="max-w-[200px]">
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Ergonomics</p>
                    <p className="font-bold uppercase text-[11px] leading-relaxed">{bike.size}</p>
                  </div>

                  <button className={`relative px-12 py-4 font-black uppercase italic tracking-[0.15em] text-sm transition-all duration-300 transform -skew-x-12 group/btn ${buttonClasses[bike.theme as keyof typeof buttonClasses]}`}>
                    <span className="relative z-10 inline-block skew-x-12">View Details</span>
                    {/* Effet de lueur au hover pour le bouton */}
                    <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-left duration-500" />
                  </button>
                </div>
              </div>

              {/* Numérotation de style "Blueprint" en fond */}
              <span className="absolute top-4 right-6 text-8xl font-black opacity-[0.03] italic pointer-events-none">
                0{bike.id.replace('c', '')}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}