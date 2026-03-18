"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface CollectionHeroProps {
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  height?: string;
}

export default function CollectionHero({ 
  title = "Style & Comfort", 
  subtitle = "Great quality with affordable prices, You get what you pay for",
  imageSrc = "/images/heros/default-hero.jpg",
  height = "h-[50vh]"
}: CollectionHeroProps) {
  
  // On ajuste le spacing : si le titre est long (> 15 car.), on réduit l'espacement
  const isLongTitle = title.length > 15;
  const spacing = isLongTitle ? "0.2em" : "0.5em";
  const animateSpacing = isLongTitle ? "0.3em" : "0.6em";

  return (
    <section className={`relative w-full ${height} flex items-center justify-center overflow-hidden border-b border-zinc-800 bg-zinc-950`}>
      
      <Image 
        src={imageSrc}
        alt={title}
        fill
        priority 
        className="object-cover object-center z-0 brightness-[0.4]"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black z-[1]" />

      <div className="relative z-10 text-center px-6 w-full max-w-7xl mx-auto">
        {/* Titre Animé avec gestion intelligente du spacing */}
        <motion.h1 
          key={title}
          initial={{ opacity: 0, letterSpacing: spacing, y: 20 }}
          animate={{ opacity: 1, letterSpacing: animateSpacing, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ paddingLeft: animateSpacing }} // Remplace le ml- pour un centrage parfait
          className="text-white text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black uppercase italic leading-[1.1] break-words"
        >
          {title}
        </motion.h1>
        
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-zinc-400 text-[10px] md:text-sm font-bold uppercase tracking-[0.2em] mt-6 mb-8 italic max-w-2xl mx-auto leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "80px", opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="h-[2px] bg-red-600 mx-auto shadow-[0_0_20px_rgba(220,38,38,0.8)]"
        />
      </div>
    </section>
  );
}