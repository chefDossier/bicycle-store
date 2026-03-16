"use client";

import { WHY_SIKK } from "@/data";

export default function WhySikk() {
  return (
    <section className="bg-black text-white py-24 px-4 md:px-10 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Titre Perfectionné (Western Stencil Chic) */}
        <h2 
          className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-center mb-20 relative z-10"
          style={{
            fontFamily: 'serif',
            WebkitTextStroke: '2px black',
            paintOrder: 'stroke fill',
            textShadow: '3px 3px 0px rgba(255, 255, 255, 0.1), 0 0 10px rgba(255, 0, 0, 0.3)'
          }}
        >
          Why SIKK?
        </h2>

        {/* Conteneur principal - Texture subtile & perspective globale */}
        <div className="flex flex-col gap-6 relative" style={{ perspective: '1000px' }}>
          
          {/* Lueur de fond signature */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[120%] bg-zinc-900/40 rounded-full blur-[120px] pointer-events-none"></div>

          {WHY_SIKK.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id}
                // Classe transform: rotateY(-3deg) pour la perspective par défaut
                className="group relative flex flex-row items-stretch border border-zinc-900/50 bg-[#050505] rounded-sm shadow-[0_15px_40px_-15px_rgba(0,0,0,0.9)] 
                           transition-all duration-700 ease-out 
                           transform rotateY(-3deg) hover:rotateY(0deg) hover:scale-105 hover:-translate-y-1
                           hover:border-[#FF0000]/20"
              >
                
                {/* 1. Bloc Icône Rouge (Premium Bevel look) */}
                <div className="flex-shrink-0 w-24 md:w-32 bg-[#FF0000] border-r-4 border-r-[#FF1111]/30 p-6 flex items-center justify-center 
                                shadow-[inset_0_2px_1px_rgba(255,255,255,0.1),inset_0_-2px_1px_rgba(0,0,0,0.1)]">
                  <div className="transition-all duration-500 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] group-hover:scale-110">
                    <Icon className="w-10 h-10 md:w-12 md:h-12 text-white" strokeWidth={1.5}/>
                  </div>
                </div>

                {/* 2. Bloc Titre (Centre - Fond très profond) */}
                <div className="flex-[3] bg-[#111111] p-6 md:p-10 flex items-center shadow-[inset_-10px_0_15px_-5px_rgba(0,0,0,0.5)] border-r border-zinc-900/50">
                  <span className="text-sm md:text-base font-black uppercase italic tracking-tighter text-zinc-100 leading-tight">
                    {item.title}
                  </span>
                </div>

                {/* 3. Bloc Détail (Droit - Fond incliné subtil) */}
                <div className="flex-[4] bg-[#191919] p-6 md:p-10 flex items-center group-hover:bg-[#1E1E1E] transition-colors">
                  <p className="text-xs md:text-sm font-bold tracking-tight text-zinc-400 group-hover:text-zinc-200 transition-colors">
                    {item.detail}
                  </p>
                </div>
                
                {/* Lueur d'interaction invisible par défaut, active au survol */}
                <div className="absolute inset-0 z-10 w-full h-full bg-[#FF0000]/5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg pointer-events-none"></div>

                {/* Petite barre décorative signature au survol */}
                <div className="absolute bottom-0 right-0 w-0 h-[2px] bg-[#FF0000] transition-all duration-700 ease-out group-hover:w-[calc(100%-8rem)] md:group-hover:w-[calc(100%-12rem)]"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}