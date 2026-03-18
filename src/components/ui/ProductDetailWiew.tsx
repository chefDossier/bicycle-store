"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// Import du store
import { useCartStore } from "@/store/useCartStore";

// React-Icons
import { HiXMark, HiPlus, HiChevronDown, HiOutlineScale, HiOutlineLink } from "react-icons/hi2";
import { MdOutlineDirectionsBike, MdOutlineSettingsInputComponent, MdOutlineStraighten, MdOutlineRadioButtonChecked } from "react-icons/md";

interface ProductColor {
  name: string;
  code: string;
}

interface Product {
  id: string | number;
  name: string;
  price: number;
  category: string; 
  type: string; // AJOUTÉ : Pour correspondre aux besoins du store
  description: string;
  images: string[];
  colors?: string[] | ProductColor[];
  features?: string[];
  specs?: {
    fit?: string;
    tires?: string;
    weight?: string;
    chain?: string;
    frame?: string;
    drivetrain?: string;
  };
}

interface ProductDetailViewProps {
  product: Product;
  mode?: "page" | "modal";
  onClose?: () => void;
  relatedProducts?: any[];
}

export default function ProductDetailView({ 
  product, 
  mode = "page", 
  onClose,
  relatedProducts = [] 
}: ProductDetailViewProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  // Actions du store
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  const initialColor = useMemo(() => {
    if (!product.colors || product.colors.length === 0) return "Standard";
    const first = product.colors[0];
    return typeof first === "string" ? first : first.name;
  }, [product.colors]);

  const [selectedColor, setSelectedColor] = useState(initialColor);
  const [openAccordion, setOpenAccordion] = useState<string | null>("desc");

  // LOGIQUE D'AJOUT AU PANIER CORRIGÉE
  const handleAddToCart = () => {
    setIsAdding(true);
    
    addItem({
      id: `${product.id}-${selectedColor}`, 
      productId: product.id.toString(), // AJOUTÉ : Identifiant de base du produit
      name: product.name,
      price: product.price,
      img: product.images[0],
      quantity: 1,
      category: product.category,
      type: product.type || "product", // AJOUTÉ : Pour les suggestions dynamiques
      color: selectedColor
    } as any);

    setTimeout(() => {
      setIsAdding(false);
      if (onClose) onClose(); 
      openCart();
    }, 600);
  };

  const buttonStyle = useMemo(() => {
    if (!product.colors || product.colors.length === 0) {
      return { bg: "white", text: "black", border: "white" };
    }
    const found = (product.colors as any[]).find(c => 
      typeof c === "string" ? c === selectedColor : c.name === selectedColor
    );
    const hex = (found && typeof found === "object") ? found.code.toLowerCase() : "#ffffff";
    const isTooDark = ["#000000", "black", "#111111", "#0a0a0a"].includes(hex);

    if (isTooDark) {
      return { bg: "#ffffff", text: "#000000", border: "#ffffff" };
    } else {
      return { bg: "transparent", text: hex, border: hex };
    }
  }, [selectedColor, product.colors]);

  const toggleAccordion = (item: string) => {
    setOpenAccordion(openAccordion === item ? null : item);
  };

  const containerClasses = mode === "modal" 
    ? "fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
    : "w-full min-h-screen bg-black text-white flex flex-col items-center justify-start py-20 px-4 md:px-10";

  const Content = (
    <div className={`custom-scrollbar relative w-full max-w-[1200px] bg-black border border-zinc-800 flex flex-col md:flex-row overflow-hidden ${mode === "modal" ? "max-h-[80vh] md:max-h-[90vh] overflow-y-auto shadow-2xl shadow-zinc-900" : ""}`}>
      
      {mode === "modal" && (
        <button onClick={onClose} className="absolute top-4 right-4 z-50 text-white hover:text-[#FF0000] transition-all duration-300">
          <HiXMark size={32} />
        </button>
      )}

      {/* SECTION GAUCHE : GALERIE */}
      <div className="w-full md:w-3/5 p-6 flex flex-col gap-4 bg-[#0a0a0a]">
        <div className="relative aspect-square w-full bg-zinc-900/50 overflow-hidden rounded-sm border border-zinc-800">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full"
            >
              <Image src={product.images[selectedImage]} alt={product.name} fill className="object-contain p-8" priority />
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex gap-2 overflow-x-auto overflow-y-hidden pb-2 items-center no-scrollbar select-none">
          {product.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`relative w-20 h-20 flex-shrink-0 border-2 rounded-sm overflow-hidden transition-all duration-300 ${
                selectedImage === idx ? "border-[#FF0000] shadow-[0_0_10px_rgba(255,0,0,0.2)]" : "border-zinc-800 opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={img} alt={`thumb-${idx}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* SECTION DROITE : INFOS */}
      <div className="w-full md:w-2/5 p-8 pb-12 border-l border-zinc-800 flex flex-col bg-black">
        <h1 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter mb-2 text-white leading-none">
          {product.name}
        </h1>
        
        <p className="text-2xl font-bold mb-1 tracking-tight">${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        
        <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-6">
          <Link href="/policies/shipping-policy" className="hover:text-white underline transition-colors">
            Shipping
          </Link> calculated at checkout.
        </p>

        {/* SÉLECTEUR DE COULEUR */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-8">
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-400 block mb-4">Select Finish: {selectedColor}</span>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((color, i) => {
                const cName = typeof color === "string" ? color : color.name;
                const cCode = typeof color === "string" ? null : color.code;
                const isSelected = selectedColor === cName;
                return (
                  <button key={i} onClick={() => setSelectedColor(cName)} className={`relative flex items-center justify-center transition-all ${isSelected ? "scale-110" : "hover:scale-105"}`}>
                    {cCode ? (
                      <div className={`w-8 h-8 rounded-full border-2 p-0.5 transition-colors ${isSelected ? "border-white" : "border-zinc-800"}`}>
                        <div className="w-full h-full rounded-full" style={{ backgroundColor: cCode }} />
                      </div>
                    ) : (
                      <span className={`px-4 py-2 text-[10px] font-black uppercase border-2 ${isSelected ? "bg-white text-black border-white" : "border-zinc-800 text-zinc-400"}`}>{cName}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* BOUTONS D'ACHAT */}
        <div className="flex flex-col gap-3 mb-6">
          <motion.button 
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            disabled={isAdding}
            className="w-full border-2 py-4 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 group flex items-center justify-center gap-2 overflow-hidden relative"
            style={{ 
              backgroundColor: isAdding ? "#00FF00" : buttonStyle.bg,
              borderColor: isAdding ? "#00FF00" : buttonStyle.border, 
              color: isAdding ? "#000" : buttonStyle.text 
            }}
          >
            <AnimatePresence mode="wait">
              {isAdding ? (
                <motion.span key="added" initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: -20 }}>Added!</motion.span>
              ) : (
                <motion.div key="add" className="flex items-center gap-2" initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: -20 }}>
                  <HiPlus className="group-hover:rotate-90 transition-transform" />
                  Add to Cart
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          <button className="w-full bg-[#5901ff] py-4 text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-[#4a00d6] transition-colors shadow-[0_5px_15px_rgba(89,1,255,0.2)] text-white">
            Buy with <span className="font-serif italic text-xl lowercase tracking-normal">shop</span>
          </button>
        </div>

        {/* GRILLE TECHNIQUE */}
        {mode === "page" && (
          <div className="grid grid-cols-2 gap-px bg-zinc-800 border border-zinc-800 mb-8 overflow-hidden rounded-sm">
            {[
              { icon: MdOutlineStraighten, label: "Fits Riders", val: product.specs?.fit || 'N/A' },
              { icon: MdOutlineRadioButtonChecked, label: "Tires", val: product.specs?.tires || 'Standard' },
              { icon: HiOutlineScale, label: "Rated Up to", val: product.specs?.weight || '300 Lbs' },
              { icon: HiOutlineLink, label: "Chain", val: product.specs?.chain || 'Standard' },
              { icon: MdOutlineSettingsInputComponent, label: "Frame", val: product.specs?.frame || 'Aluminum' },
              { icon: MdOutlineDirectionsBike, label: "Drivetrain", val: product.specs?.drivetrain || '7-Speed' }
            ].map((spec, i) => (
              <div key={i} className="bg-black p-3 flex items-center gap-3">
                <spec.icon size={20} className="text-zinc-400" />
                <div className="flex flex-col">
                  <span className="text-[8px] text-zinc-500 uppercase font-bold tracking-tighter">{spec.label}</span>
                  <span className="text-[10px] text-white font-black uppercase italic leading-none mt-0.5">{spec.val}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ACCORDÉONS */}
        <div className="border-t border-zinc-800">
          {[
            { id: 'desc', label: 'Description', content: product.description },
            { id: 'ship', label: 'Shipping Information', content: "We ship out the next business day. $99 Flat Rate Shipping on all bicycles." },
            { id: 'ask', label: 'Ask a Question' }
          ].map((item) => (
            <div key={item.id} className="border-b border-zinc-800">
              <button onClick={() => toggleAccordion(item.id)} className="w-full py-5 flex justify-between items-center group transition-colors hover:text-[#FF0000]">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">{item.label}</span>
                <HiChevronDown size={18} className={`transition-transform duration-300 text-white ${openAccordion === item.id ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openAccordion === item.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="pb-6 text-[11px] leading-relaxed text-zinc-400 uppercase tracking-wider">
                      {item.id !== 'ask' ? <p>{item.content}</p> : (
                        <div className="space-y-4 pt-2">
                          <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="NAME" className="bg-transparent border border-zinc-800 p-3 text-[10px] outline-none focus:border-white transition-colors" />
                            <input type="email" placeholder="EMAIL" className="bg-transparent border border-zinc-800 p-3 text-[10px] outline-none focus:border-white transition-colors" />
                          </div>
                          <textarea placeholder="MESSAGE" rows={3} className="w-full bg-transparent border border-zinc-800 p-3 text-[10px] outline-none focus:border-white transition-colors resize-none"></textarea>
                          <button className="bg-[#FF0000] text-white px-8 py-3 text-[10px] font-black hover:bg-red-700 transition-colors">SEND MESSAGE</button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* PAIRS WELL WITH - CORRIGÉ AVEC TOUS LES PARAMÈTRES REQUIS */}
        <div className="mt-12">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] mb-6 italic text-zinc-500 border-b border-zinc-800 pb-2">
            Pairs Well With
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {relatedProducts.slice(0, 3).map((item) => (
              <div key={item.id} className="group flex flex-col">
                <Link href={`/products/${item.id}`} className="block">
                  <div className="relative aspect-square bg-zinc-900 rounded-sm overflow-hidden mb-2 border border-zinc-800 group-hover:border-[#FF0000] transition-colors duration-300">
                    <Image 
                      src={item.img} 
                      alt={item.name} 
                      fill 
                      className="object-cover p-2 group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <span className="text-[8px] font-black bg-white text-black px-2 py-1 -skew-x-12">VIEW</span>
                    </div>
                  </div>
                  <h4 className="text-[8px] font-black uppercase leading-tight line-clamp-2 mb-1 group-hover:text-[#FF0000] transition-colors">
                    {item.name}
                  </h4>
                </Link>

                <div className="flex items-center justify-between mt-auto">
                  <p className="text-[9px] font-bold text-zinc-400">${item.price}</p>
                  
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      addItem({
                        id: `${item.id}-Standard`, // Formaté pour éviter les conflits
                        productId: item.id.toString(),
                        name: item.name,
                        price: item.price,
                        img: item.img,
                        quantity: 1,
                        category: item.category || "accessories",
                        type: item.type || "acc", // Donnée requise
                        color: "Standard"
                      } as any);
                      openCart();
                    }}
                    className="text-white hover:text-[#FF0000] transition-colors p-1"
                  >
                    <HiPlus size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (mode === "modal") {
    return (
      <AnimatePresence>
        <div className={containerClasses}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose} />
          <motion.div initial={{ scale: 0.95, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 30 }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="relative w-full z-10 flex justify-center">
            {Content}
          </motion.div>
        </div>
      </AnimatePresence>
    );
  }

  return <div className={containerClasses}>{Content}</div>;
}