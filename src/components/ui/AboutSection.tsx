"use client";

export default function AboutSection() {
  return (
    <section className="relative w-full min-h-[600px] bg-black overflow-hidden flex flex-col md:flex-row">
      
      {/* --- PARTIE GAUCHE : VIDÉO --- */}
      <div className="relative w-full md:w-1/2 h-[400px] md:h-auto overflow-hidden">
        {/* On simule la vidéo avec un tag video HTML5 standard */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105"
        >
          <source src="/videos/coast-ride.mp4" type="video/mp4" />
          {/* Fallback image si la vidéo ne charge pas */}
          <img src="/images/bike-white.jpg" alt="Sikk Ride" className="object-cover w-full h-full" />
        </video>

        {/* Overlay pour assombrir légèrement la vidéo et lier au design global */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/60 md:to-transparent" />
      </div>

      {/* --- SÉPARATEUR DIAGONAL (Le "Surprise" factor) --- */}
      <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-32 bg-black -skew-x-[6deg] -translate-x-1/2 z-10" />

      {/* --- PARTIE DROITE : CONTENU --- */}
      <div className="w-full md:w-1/2 bg-[#121212] flex items-center justify-center p-10 md:p-24 relative z-20">
        <div className="max-w-md">
          <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-white mb-6 leading-none">
            Born on <br />
            <span className="text-[#FF0000]">the Coast</span>
          </h2>
          
          <p className="text-zinc-400 text-sm md:text-base font-bold uppercase tracking-tight leading-relaxed mb-10 opacity-80">
            SIKK started with one goal: to build a cruiser that rides smoother, 
            lasts longer, and looks way better. Every frame is designed with 
            comfort geometry and custom fat tires to float over sand, 
            streets, and everything in between.
          </p>

          {/* Bouton avec biseautage inversé pour casser la routine */}
          <button className="group relative">
            <div className="absolute inset-0 bg-white translate-x-2 translate-y-2 transition-transform group-hover:translate-x-0 group-hover:translate-y-0" />
            <div className="relative bg-[#FF0000] px-10 py-4 -skew-x-12 border border-black transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1">
              <span className="inline-block skew-x-12 text-white font-black uppercase italic tracking-widest text-sm">
                Learn Our Story
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Barre de lueur rouge en bas pour la finition */}
      <div className="absolute bottom-0 right-0 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#FF0000] to-transparent opacity-50" />
    </section>
  );
}