"use client";

import CollectionHero from "@/components/best-sellers/BestSellersHero";
import Accessories from "@/components/ui/Accessories";
import { motion } from "framer-motion";

export default function AccessoriesPage() {
  return (
    <main className="bg-black min-h-screen">
      {/* Utilisation du composant générique avec une image spécifique */}
      <CollectionHero 
        title="Accessories" 
        imageSrc="/images/bicycles/acc-seat.jpg" 
      />

      {/* Container pour le contenu principal */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* Section d'introduction subtile */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <p className="text-zinc-500 text-sm font-medium uppercase tracking-[0.2em] max-w-2xl mx-auto">
            Enhance your SIKK ride with our premium selection of bolt-on upgrades 
            and essential gear. Engineered for performance and style.
          </p>
          <div className="h-[1px] w-20 bg-zinc-800 mx-auto mt-8" />
        </motion.div>

        {/* Le composant Accessories avec la pagination activée (16 par page) */}
        <Accessories isFullPage={true} />

      </div>

      {/* Section de réassurance en bas de page (Optionnel) */}
      <section className="py-20 border-t border-zinc-900 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-widest mb-3">Fast Shipping</h4>
            <p className="text-zinc-500 text-xs tracking-tight">Global delivery on all accessory orders.</p>
          </div>
          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-widest mb-3">Sikk Fitment</h4>
            <p className="text-zinc-500 text-xs tracking-tight">Guaranteed compatibility with all SIKK models.</p>
          </div>
          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-widest mb-3">Support</h4>
            <p className="text-zinc-500 text-xs tracking-tight">Expert technical assistance available 24/7.</p>
          </div>
        </div>
      </section>
    </main>
  );
}