"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiXMark } from "react-icons/hi2";

export default function DiscountBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Apparition légèrement différée
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ ease: [0.23, 1, 0.32, 1], duration: 0.8 }}
          className="fixed bottom-8 left-8 z-[999] max-w-[280px]"
        >
          <div className="relative group">
            {/* Conteneur Minimaliste */}
            <div className="flex items-start gap-4 p-2">
              {/* Indicateur de ligne verticale (plus discret qu'une icône) */}
              <div className="w-[2px] h-10 bg-[#FF0000] mt-1 shadow-[0_0_10px_rgba(255,0,0,0.5)]" />
              
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-[#FF0000]">
                    Offer
                  </span>
                  <button
                    onClick={() => setIsVisible(false)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-zinc-600 hover:text-white"
                  >
                    <HiXMark size={14} />
                  </button>
                </div>
                
                <p className="text-[10px] font-bold uppercase italic text-zinc-300 tracking-tight leading-tight mt-1">
                  10% Credit discount <br /> 
                  <span className="text-white">on bank transfer</span>
                </p>
              </div>
            </div>

            {/* Effet de reflet furtif au survol */}
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-sm" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}