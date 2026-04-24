"use client";

import Image from "next/image";
import Link from "next/link";
import { FEATURED_BIKES } from "@/data";

export default function FeaturedBikes() {
  return (
    <section className="bg-black py-24 overflow-hidden">
      <div className="px-4 md:px-10 mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter text-white leading-none">
            Featured <br /> <span className="text-[#FF0000]">Bikes</span>
          </h2>
        </div>
        <div className="hidden md:block text-zinc-500 font-bold uppercase tracking-[0.3em] text-xs">
          Explore the elite collection
        </div>
      </div>

      {/* Grid avec décalage (Staggered Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-900/30 border-y border-zinc-900">
        {FEATURED_BIKES.map((bike, index) => (
          <div 
            key={bike.id} 
            className={`group relative bg-black p-8 transition-all duration-700 hover:bg-[#050505] overflow-hidden ${
              index % 2 !== 0 ? "md:translate-y-12" : ""
            }`}
          >
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#FF0000]/0 to-[#FF0000]/5 opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Badge */}
            {bike.badge && (
              <span className="absolute top-6 left-6 z-20 bg-[#FF0000] text-white text-[10px] font-black uppercase px-3 py-1 italic tracking-widest">
                {bike.badge}
              </span>
            )}

            {/* Image avec effet de Zoom & Tilt */}
            <div className="relative w-full aspect-[4/5] mb-8 overflow-hidden">
              <Image
                src={bike.img}
                alt={bike.name}
                fill
                className="object-cover transition-transform duration-1000 scale-110 group-hover:scale-125 group-hover:rotate-2"
              />
              
              {/* Overlay Prix "Chic" */}
              <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20">
                <div className="backdrop-blur-md bg-white/5 border border-white/10 p-4 flex justify-between items-center">
                  <span className="text-white font-black text-xl">${bike.price}</span>
                  <div className="flex gap-1">
                    {bike.colors?.map((c, i) => (
                      <div 
                        key={i} 
                        className="w-3 h-3 rounded-full border border-white/20" 
                        title={c.name}
                        style={{ backgroundColor: c.code }} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-white font-black uppercase italic text-lg leading-tight mb-6 group-hover:text-[#FF0000] transition-colors min-h-[56px]">
                {bike.name}
              </h3>
              
              {/* Bouton transformé en Link pour navigation directe */}
              <Link 
                href={`/products/${bike.id}`}
                className="block w-full relative py-4 border border-zinc-800 overflow-hidden group/btn text-center"
              >
                <div className="absolute inset-0 bg-[#FF0000] -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
                <span className="relative z-10 text-zinc-400 group-hover/btn:text-white font-bold uppercase italic text-sm tracking-widest transition-colors">
                  View Bike
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Spacer pour compenser le décalage de la grille */}
      <div className="h-24 md:h-32" />
    </section>
  );
}