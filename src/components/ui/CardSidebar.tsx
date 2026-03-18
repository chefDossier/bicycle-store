"use client";

import { useCartStore } from "@/store/useCartStore";
import { motion, AnimatePresence } from "framer-motion";
import { 
  XMarkIcon, 
  PlusIcon, 
  MinusIcon, 
  ShoppingBagIcon, 
  ArrowRightIcon,
  TrashIcon 
} from "@heroicons/react/24/outline";
import { PlusIcon as PlusIconSolid } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

// --- IMPORTATION DE TES DONNÉES ---
import { PRODUCTS } from "@/data/index"; 

interface Product {
  id: string | number;
  name: string;
  price: number;
  category: string;
  type: string;
  images: string[];
  img?: string;
  [key: string]: any;
}

export default function CartSidebar() {
  const { isOpen, closeCart, items, removeItem, addItem, updateQuantity } = useCartStore();

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // --- LOGIQUE DE SUGGESTION CORRIGÉE ---
  const dynamicSuggestions = useMemo(() => {
    if (items.length === 0) {
      return PRODUCTS.filter(p => p.category === "popular").slice(0, 4);
    }

    const lastItem = items[items.length - 1];
    const lastProductId = (lastItem as any).productId || lastItem.id.toString().split('-')[0];
    
    const fullProductData = PRODUCTS.find(p => p.id.toString() === lastProductId.toString());
    const currentType = fullProductData?.type || lastItem.category;

    let suggestions = PRODUCTS.filter(p => {
      const isSameType = p.type === currentType;
      const alreadyInCart = items.some(item => {
        const cartId = (item as any).productId || item.id.toString().split('-')[0];
        return cartId.toString() === p.id.toString();
      });
      return isSameType && !alreadyInCart;
    });

    if (suggestions.length < 2) {
      const fillers = PRODUCTS.filter(p => {
        const isFiller = p.category === "acc" || p.category === "popular";
        const alreadyInCart = items.some(item => (item as any).productId === p.id || item.id.toString().startsWith(p.id.toString()));
        const alreadyInSugg = suggestions.some(s => s.id === p.id);
        return isFiller && !alreadyInCart && !alreadyInSugg;
      });
      suggestions = [...suggestions, ...fillers];
    }

    return suggestions.slice(0, 4);
  }, [items]);

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-[999]"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 40, stiffness: 400 }}
            className="fixed right-0 top-0 h-screen w-full md:w-[480px] bg-black border-l border-zinc-900 z-[1000] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-950/50">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <ShoppingBagIcon className="text-[#FF0000] w-6 h-6" />
                  {items.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-white text-black text-[8px] font-black px-1 min-w-[14px] h-[14px] flex items-center justify-center rounded-full">
                      {items.length}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-black uppercase italic tracking-tighter text-white">Your Cart</h2>
              </div>
              <button onClick={closeCart} className="p-2 hover:bg-zinc-900 transition-colors group">
                <XMarkIcon className="text-zinc-500 group-hover:text-white w-6 h-6 transition-colors" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-10 bg-black">
              
              <section>
                {items.length === 0 ? (
                  <div className="py-20 text-center space-y-4">
                    <p className="text-zinc-700 font-black uppercase text-xs tracking-[0.3em]">Empty Bag</p>
                    <button onClick={closeCart} className="text-[#FF0000] text-[10px] font-black uppercase underline decoration-2 underline-offset-8 hover:text-white transition-colors">
                      Explore Collections
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 group/item">
                        <Link 
                          href={`/products/${(item as any).productId || item.id.toString().split('-')[0]}`} 
                          onClick={closeCart} 
                          className="relative w-24 h-24 bg-zinc-900 border border-zinc-800 shrink-0 overflow-hidden"
                        >
                          <Image src={item.img} alt={item.name} fill className="object-cover group-hover/item:scale-110 transition-transform duration-700" />
                        </Link>
                        
                        <div className="flex-1 flex flex-col justify-between py-1">
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <h4 className="text-[11px] font-black uppercase italic text-white leading-tight tracking-tight">{item.name}</h4>
                              {item.color && (
                                <span className="text-[8px] text-zinc-600 font-bold uppercase tracking-[0.2em]">{item.color}</span>
                              )}
                            </div>
                            <button onClick={() => removeItem(item.id)} className="text-zinc-800 hover:text-[#FF0000] transition-colors">
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center border border-zinc-800 bg-black">
                              <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-white border-r border-zinc-800 transition-colors"><MinusIcon className="w-3 h-3" /></button>
                              <span className="px-4 text-[10px] font-black text-white">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-white border-l border-zinc-800 transition-colors"><PlusIcon className="w-3 h-3" /></button>
                            </div>
                            <span className="text-sm font-black text-white italic tracking-tighter">${(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* DYNAMIC SUGGESTIONS */}
              {dynamicSuggestions.length > 0 && (
                <section className="pt-10 border-t border-zinc-900">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 italic">Complete the set</h3>
                    <div className="h-[1px] flex-1 bg-zinc-900 ml-4"></div>
                  </div>
                  
                  {/* Utilisation de ta classe personnalisée custom-scrollbar */}
                  <div className="flex gap-4 overflow-x-auto pb-6 custom-scrollbar">
                    {dynamicSuggestions.map((sugg) => (
                      <div key={sugg.id} className="min-w-[160px] group/sugg relative">
                        {/* Wrapper visuel cliquable */}
                        <div className="relative aspect-[4/5] bg-zinc-900 border border-zinc-800 mb-3 overflow-hidden">
                          <Link 
                            href={`/products/${sugg.id}`} 
                            onClick={closeCart}
                            className="absolute inset-0 z-10"
                          >
                            <Image 
                              src={sugg.img || (sugg.images && sugg.images[0]) || "/placeholder.jpg"} 
                              alt={sugg.name} 
                              fill 
                              className="object-contain p-4 opacity-60 group-hover/sugg:opacity-100 group-hover/sugg:scale-110 transition-all duration-700" 
                            />
                          </Link>

                          {/* Bouton "+" intégré à l'intérieur de l'image, plus petit et discret */}
                          <button 
                            onClick={(e) => {
                              e.preventDefault();
                              addItem({
                                id: `${sugg.id}-Standard`,
                                productId: sugg.id,
                                name: sugg.name,
                                price: sugg.price,
                                img: sugg.img || (sugg.images && sugg.images[0]),
                                quantity: 1,
                                category: sugg.category,
                                type: sugg.type,
                                color: "Standard"
                              } as any);
                            }}
                            className="absolute bottom-2 right-2 bg-white text-black p-2 hover:bg-[#FF0000] hover:text-white transition-all z-20 opacity-0 translate-y-2 group-hover/sugg:opacity-100 group-hover/sugg:translate-y-0"
                          >
                            <PlusIconSolid className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Textes cliquables également */}
                        <Link href={`/products/${sugg.id}`} onClick={closeCart}>
                          <p className="text-[9px] font-black uppercase leading-tight line-clamp-2 text-zinc-400 group-hover/sugg:text-white transition-colors">
                            {sugg.name}
                          </p>
                          <p className="text-[11px] font-black text-[#FF0000] mt-1 italic tracking-tighter">
                            ${sugg.price.toLocaleString()}
                          </p>
                        </Link>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-8 bg-zinc-950 border-t border-zinc-900">
                <div className="flex justify-between items-end mb-8">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Subtotal</span>
                    <p className="text-4xl font-black text-white italic tracking-tighter leading-none">${subtotal.toLocaleString()}</p>
                  </div>
                </div>

                <button className="w-full group/btn relative overflow-hidden active:scale-[0.98] transition-all">
                  <div className="bg-[#FF0000] py-5 px-8 -skew-x-12 flex items-center justify-center gap-4 group-hover/btn:bg-white transition-colors duration-500">
                    <span className="text-white group-hover/btn:text-black font-black uppercase italic tracking-[0.2em] text-sm skew-x-12">
                      Secure Checkout
                    </span>
                    <ArrowRightIcon className="w-5 h-5 text-white group-hover/btn:text-black skew-x-12" />
                  </div>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}