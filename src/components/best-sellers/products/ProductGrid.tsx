"use client";

import { useState, useRef } from "react";
import { PRODUCTS } from "@/data/index";
import ProductCard from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronDown, HiChevronUp } from "react-icons/hi2";
import ProductDetailView from "../../ui/ProductDetailWiew"; 

interface ProductGridProps {
  collectionSlug?: string;
}

export default function ProductGrid({ collectionSlug }: ProductGridProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // --- LOGIQUE DE FILTRAGE ---
  const filteredProducts = PRODUCTS.filter((product) => {
    if (collectionSlug === "all") return true;
    if (collectionSlug && collectionSlug !== "best-sellers") {
      return product.category === collectionSlug || product.type === collectionSlug;
    }
    return product.category !== 'acc' && product.category !== 'apparel';
  });

  const handleToggleExpand = () => {
    if (!isExpanded) {
      setIsLoading(true);
      setTimeout(() => {
        setIsExpanded(true);
        setIsLoading(false);
      }, 1200);
    } else {
      gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        setIsExpanded(false);
      }, 300);
    }
  };

  const shouldPaginate = !collectionSlug || collectionSlug === "best-sellers";
  const visibleProducts = (shouldPaginate && !isExpanded) 
    ? filteredProducts.slice(0, 6) 
    : filteredProducts;

  return (
    <section className="w-full bg-black py-16" ref={gridRef}>
      <div className="max-w-[1400px] mx-auto px-4 md:px-10">
        
        {/* Header dynamique */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-zinc-500 text-[13px] font-medium mb-1 italic">
              {collectionSlug === "all" 
                ? "Full SIKK Catalog: Bicycles, Accessories & Apparel"
                : collectionSlug 
                  ? `Exploring our ${collectionSlug.replace(/-/g, ' ')} collection`
                  : "These are the top selling SIKK bike models we offer"}
            </p>
            <h2 className="text-white text-[16px] font-bold uppercase tracking-widest flex items-center gap-3">
              {filteredProducts.length} {filteredProducts.length > 1 ? "products" : "product"}
              <span className="h-[1px] w-12 bg-zinc-800 hidden md:block" />
            </h2>
          </div>
        </div>

        {/* Grille de produits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              >
                <ProductCard 
                  product={product} 
                  onQuickView={() => setSelectedProduct({
                    ...product,
                    // Fusion des données réelles avec les données par défaut (roue de secours)
                    images: product.images || [product.img],
                    price: product.price || 1099.99,
                    description: product.description || "High-quality SIKK engineering with custom fat tire geometry.",
                    colors: product.colors || ["Chrome", "Matte Black", "Desert Sand"]
                  })}
                />
              </motion.div>
            ))}

            {/* État de chargement (Skeletons) */}
            {isLoading && (
              <>
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={`skeleton-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col space-y-6"
                  >
                    <div className="relative aspect-[4/5] bg-zinc-900/50 rounded-sm overflow-hidden">
                      <motion.div 
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-zinc-800/10 to-transparent"
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="h-4 bg-zinc-900 w-3/4 rounded" />
                      <div className="h-3 bg-zinc-900 w-1/4 rounded" />
                    </div>
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Bouton Pagination / Voir Plus */}
        {shouldPaginate && filteredProducts.length > 6 && (
          <div className="mt-20 flex justify-center">
            <motion.button
              disabled={isLoading}
              onClick={handleToggleExpand}
              className={`group flex flex-col items-center gap-3 ${isLoading ? "opacity-50 cursor-wait" : "cursor-pointer"}`}
            >
              <span className="text-white text-[11px] font-black uppercase tracking-[0.4em]">
                {isLoading ? "Loading..." : isExpanded ? "See Less" : "See More"}
              </span>
              <div className="relative h-12 w-12 rounded-full border border-zinc-800 flex items-center justify-center overflow-hidden transition-colors group-hover:border-red-600">
                {isLoading ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-5 h-5 border-2 border-red-600 border-t-transparent rounded-full"
                  />
                ) : (
                  <motion.div
                    animate={{ y: isExpanded ? -2 : 2 }}
                    transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
                    className="text-white group-hover:text-red-600"
                  >
                    {isExpanded ? <HiChevronUp size={20} /> : <HiChevronDown size={20} />}
                  </motion.div>
                )}
                <div className="absolute inset-0 bg-red-600/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </div>
            </motion.button>
          </div>
        )}
      </div>

      {/* --- MODAL DE DÉTAIL --- */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailView 
            product={selectedProduct} 
            mode="modal" 
            onClose={() => setSelectedProduct(null)}
            relatedProducts={PRODUCTS.filter(p => p.id !== selectedProduct.id).slice(0, 4)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
}