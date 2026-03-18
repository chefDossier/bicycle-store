"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { PRODUCTS, FEATURED_BIKES } from "@/data";

// 1. Définition d'une interface stricte pour la vue de comparaison
interface ComparisonBike {
  id: string | number;
  name: string;
  price: number | string;
  img: string;
  theme: 'red' | 'white' | 'dark';
  bestFor: string;
  sizeInfo: string;
  frame: string;
  speed: string | number;
  tireWidth: string;
}

const COMPARISON_CONFIG: Record<string, { theme: 'red' | 'white' | 'dark', bestFor: string, sizeInfo: string, customFrame?: string, customSpeed?: string }> = {
  "301": { 
    theme: "red", 
    bestFor: "Neighborhoods", 
    sizeInfo: "Fits riders 5'8\"– 6'6\"",
    customFrame: "Aluminum",
    customSpeed: "7"
  },
  "302": { 
    theme: "white", 
    bestFor: "Bike Paths", 
    sizeInfo: "Fits riders 5'2\"– 5'10\"",
    customFrame: "Aluminum",
    customSpeed: "7"
  },
  "303": { 
    theme: "dark", 
    bestFor: "Sand & Rough Terrain", 
    sizeInfo: "Fits riders 5'10\"– 6'8\"",
    customFrame: "Reinforced Aluminum",
    customSpeed: "7"
  },
};

export default function BikeComparison() {
  const bikesToCompare = useMemo(() => {
    // On fusionne les tableaux
    const all = [...PRODUCTS, ...FEATURED_BIKES];
    
    return all
      .filter(p => COMPARISON_CONFIG[String(p.id)])
      .map((p): ComparisonBike => {
        const config = COMPARISON_CONFIG[String(p.id)];
        
        // On utilise un cast local en 'any' uniquement pour l'extraction des données
        // afin de ne pas bloquer sur les propriétés manquantes dans l'interface de base
        const product = p as any;

        return {
          id: product.id,
          name: product.name,
          price: product.price,
          img: product.img || (product.images ? product.images[0] : ""),
          theme: config.theme,
          bestFor: config.bestFor,
          sizeInfo: config.sizeInfo,
          // Fallbacks intelligents
          frame: product.frame || product.specs?.frame || config.customFrame || "Aluminum",
          speed: product.speed || product.specs?.speed || config.customSpeed || "1",
          tireWidth: product.tireWidth || product.specs?.tireWidth || '4.0"'
        };
      });
  }, []);

  return (
    <section className="bg-black py-24 px-4 md:px-10">
      <h2 className="text-4xl md:text-5xl font-black text-center uppercase italic tracking-tighter text-white mb-20">
        Which Bike Is <span className="text-[#FF0000]">For Me?</span>
      </h2>

      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {bikesToCompare.map((bike, index) => {
          // Les objets de classes restent identiques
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
              className={`relative flex flex-col lg:flex-row items-stretch overflow-hidden group transition-all duration-500 border-2 hover:scale-[1.01] shadow-2xl ${themeClasses[bike.theme]}`}
            >
              {/* Image Section */}
              <div className="relative w-full lg:w-1/3 h-[300px] lg:h-auto overflow-hidden bg-zinc-900">
                <Image 
                  src={bike.img} 
                  alt={bike.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Grid Content */}
              <div className="flex-1 p-8 md:p-12 grid grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-8 relative">
                <div className="col-span-2 md:col-span-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Model</p>
                  <p className="font-black italic uppercase text-lg leading-tight tracking-tighter">{bike.name}</p>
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
                  <p className="text-4xl font-black italic underline decoration-[#FF0000] decoration-4 underline-offset-8">
                    {bike.tireWidth}
                  </p>
                </div>

                <div className="flex flex-col justify-center">
                  <div className={`inline-block px-5 py-2 rounded-sm font-black uppercase italic text-[11px] tracking-[0.15em] mb-2 self-start transform -rotate-2 ${badgeClasses[bike.theme]}`}>
                    Best For
                  </div>
                  <p className="font-bold uppercase text-sm tracking-tight">{bike.bestFor}</p>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Price</p>
                  <p className="text-4xl font-black italic tracking-tighter">${bike.price}</p>
                </div>

                {/* Footer section */}
                <div className="col-span-2 flex flex-col md:flex-row md:items-end justify-between gap-8 pt-8 mt-4 border-t border-current/10">
                  <div className="max-w-[250px]">
                    <p className="text-[10px] font-black uppercase tracking-[0.25em] mb-2 opacity-60">Ergonomics</p>
                    <p className="font-bold uppercase text-[11px] leading-relaxed">{bike.sizeInfo}</p>
                  </div>

                  <Link 
                    href={`/products/${bike.id}`}
                    className={`relative px-12 py-4 font-black uppercase italic tracking-[0.15em] text-sm transition-all duration-300 transform -skew-x-12 group/btn text-center ${buttonClasses[bike.theme]}`}
                  >
                    <span className="relative z-10 inline-block skew-x-12">View Details</span>
                    <div className="absolute inset-0 bg-white/20 scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-left duration-500" />
                  </Link>
                </div>
              </div>

              {/* Blueprint ID background */}
              <span className="absolute top-4 right-6 text-8xl font-black opacity-[0.03] italic pointer-events-none">
                0{index + 1}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}