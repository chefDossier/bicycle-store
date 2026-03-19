import Image from 'next/image';

export default function Hero() {
  return (
    // Section principale avec overflow-hidden pour parer à tout débordement de l'ombre/stroke
    <section className="w-full flex flex-col font-sans overflow-hidden bg-black">
      {/* 2. Zone de l'Image de Fond (Vélo + Graffiti) */}
      {/* On garde l'aspect ratio pour la structure */}
      <div className="relative w-full aspect-[2/1] min-h-[500px] flex items-center justify-center">
        <Image
          src="/images/bicycles/bike-heroic.png" // Ton image originale ici
          alt="SIKK Beach Cruiser sur fond de graffiti"
          fill 
          priority
          className="object-cover object-center opacity-90" // Légère opacité pour faire ressortir le texte
        />

        {/* 3. Zone du Logo Massif, CENTRÉ et 2X PLUS GROS */}
        {/* CORRECTION : Positionnement absolu centré (inset-0 + flex center) */}
        <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
        </div>
      </div>
    </section>
  );
}