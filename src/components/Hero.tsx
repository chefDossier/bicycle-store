import Image from 'next/image';

export default function Hero() {
  return (
    // Section principale avec overflow-hidden pour parer à tout débordement de l'ombre/stroke
    <section className="w-full flex flex-col font-sans overflow-hidden bg-black">
      
      {/* 1. Zone du Titre (Feel The Ride) */}
      <div className="bg-black w-full py-6 md:py-10 flex items-center justify-center border-b border-zinc-900">
        <h1 className="text-white text-5xl md:text-8xl font-black tracking-tight leading-none text-center">
          Feel <span className="font-light opacity-60">The</span> Ride
        </h1>
      </div>

      {/* 2. Zone de l'Image de Fond (Vélo + Graffiti) */}
      {/* On garde l'aspect ratio pour la structure */}
      <div className="relative w-full aspect-[2/1] min-h-[500px] flex items-center justify-center">
        <Image
          src="/images/bicycles/bike-hero.png" // Ton image originale ici
          alt="SIKK Beach Cruiser sur fond de graffiti"
          fill 
          priority
          className="object-cover object-center opacity-90" // Légère opacité pour faire ressortir le texte
        />

        {/* 3. Zone du Logo Massif, CENTRÉ et 2X PLUS GROS */}
        {/* CORRECTION : Positionnement absolu centré (inset-0 + flex center) */}
        <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-center">
            
            {/* L'icône de l'étoile bouclier (Placeholder simplifié) */}
            {/* On l'agrandit aussi pour suivre le mouvement */}
            <div className="flex-shrink-0 w-20 h-20 md:w-32 md:h-32 rounded-full border-8 border-white flex items-center justify-center bg-black text-white text-4xl md:text-6xl font-bold p-2 shadow-2xl">
              <span className="scale-[2]">★</span>
            </div>

            {/* Le texte massique SIKK BEACH CRUISERS */}
            {/* CORRECTION : text-9xl (2x plus gros), et stroke TRÈS prononcé */}
            <h2 
              className="text-white text-4xl md:text-8xl font-extrabold uppercase tracking-tighter leading-none"
              style={{
                fontFamily: 'serif',
                /* On utilise une variable CSS pour adapter le contour : 
                  3px sur mobile, 8px sur desktop (plus équilibré que 12px) 
                */
                WebkitTextStroke: 'var(--stroke-width, 3px) black',
                paintOrder: 'stroke fill',
                textShadow: 'var(--shadow-offset, 4px) var(--shadow-offset, 4px) 0px #000',
                // @ts-ignore - Variables CSS personnalisées
                '--stroke-width': 'clamp(3px, 1vw, 8px)',
                '--shadow-offset': 'clamp(4px, 1vw, 8px)',
              }}
            >
              SIKK BEACH CRUISERS
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}