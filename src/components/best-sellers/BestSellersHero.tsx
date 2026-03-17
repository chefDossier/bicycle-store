"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface CollectionHeroProps {
  title: string;
  imageSrc: string;
}

export default function CollectionHero({ title, imageSrc }: CollectionHeroProps) {
  return (
    <section className="relative w-full h-[50vh] flex items-center justify-center overflow-hidden border-b border-zinc-800 bg-zinc-950">
      
      <Image 
        src={imageSrc}
        alt={title}
        fill
        priority 
        className="object-cover object-center z-0 brightness-[0.5]"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-[1]" />

      <div className="relative z-10 text-center px-4">
        <motion.h1 
          key={title}
          initial={{ opacity: 0, letterSpacing: "0.5em", y: 10 }}
          animate={{ opacity: 1, letterSpacing: "1em", y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-white text-3xl md:text-6xl font-black uppercase tracking-[1em] ml-[1em]"
        >
          {title}
        </motion.h1>
        
        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "100px", opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="h-1 bg-red-600 mx-auto mt-6 shadow-[0_0_15px_rgba(220,38,38,0.5)]"
        />
      </div>
    </section>
  );
}