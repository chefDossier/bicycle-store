"use client";

import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

export default function FinalCTA() {
  return (
    <section className="relative bg-[#050505] py-32 px-4 overflow-hidden border-t border-zinc-900">
      
      {/* 1. Ambiance de fond : Lueur rouge diffuse */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#FF0000]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* 2. Logo Icon Perfectionné */}
        <div className="flex justify-center mb-10">
          <div className="relative group">
            {/* Lueur de noyau (intense) */}
            <div className="absolute inset-0 bg-[#FF0000] blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-700 animate-pulse" />
            {/* Lueur de diffusion (large) */}
            <div className="absolute inset-0 bg-[#FF0000] blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-1000" />
            
            <div className="relative z-10 transition-transform duration-700 group-hover:scale-110">
              <Image 
                src="/logo.png" 
                alt="Sikk Icon" 
                width={80}
                height={80}
                className="invert brightness-200 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              />
            </div>
          </div>
        </div>

        {/* 3. Typographie d'Impact */}
        <h2 className="text-6xl md:text-8xl font-black text-white uppercase italic tracking-tighter mb-8 leading-none">
          READY TO RIDE <br />
          <span className="text-[#FF0000] drop-shadow-[0_0_30px_rgba(255,0,0,0.2)]">SIKK?</span>
        </h2>

        {/* 4. Points de réassurance avec effet "LED" */}
        <div className="flex flex-wrap justify-center gap-y-4 gap-x-12 mb-16">
          {[
            "Fast Nationwide Shipping",
            "2-Year Warranty",
            "Ships 85% Assembled"
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-[#FF0000] rounded-full shadow-[0_0_10px_#FF0000,0_0_20px_#FF0000]" />
              <p className="text-zinc-500 font-black uppercase tracking-[0.2em] text-[10px]">
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* 5. Bouton CTA avec effet Shimmer */}
        <button className="group relative inline-flex items-center justify-center overflow-hidden">
          {/* Fond biseauté principal */}
          <div className="absolute inset-0 bg-[#FF0000] -skew-x-[12deg] shadow-[0_15px_50px_rgba(255,0,0,0.4)] transition-transform duration-500 group-hover:scale-105" />
          
          {/* Effet Shimmer (Reflet blanc qui passe) */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-[12deg]" />
          
          <div className="relative z-10 px-20 py-7 flex items-center gap-5">
            <span className="text-2xl font-black uppercase italic tracking-[0.1em] text-white">
              Shop Now
            </span>
            <FaArrowRight className="text-white text-xl group-hover:translate-x-3 transition-transform duration-300" />
          </div>
        </button>

      </div>

      {/* 6. Bordure de fin "Scanline" */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#FF0000] to-transparent opacity-30" />
    </section>
  );
}