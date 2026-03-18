"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineBars3, HiOutlineUser, HiOutlineShoppingCart } from "react-icons/hi2";
import { FaInstagram, FaFacebookF, FaYoutube, FaTiktok } from "react-icons/fa";
import MobileMenu from "./MobileMenu"; 
import Link from "next/link";
// On importe le store pour piloter le panier
import { useCartStore } from "@/store/useCartStore";

export default function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Récupération des fonctions et données du store
  const openCart = useCartStore((state) => state.openCart);
  const cartItemsCount = useCartStore((state) => state.items.length);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const MainNavContent = ({ sticky }: { sticky: boolean }) => (
    <div className={`bg-black text-white py-4 px-8 flex items-center justify-between transition-all duration-500 ${sticky ? "h-20 shadow-2xl border-b border-zinc-800" : "h-28"}`}>
      
      {/* Menu Hamburger */}
      <div className="flex-1">
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="bg-[#FF0000] p-2 hover:bg-red-700 transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(255,0,0,0.3)]"
        >
          <HiOutlineBars3 className="w-8 h-8 text-white" />
        </button>
      </div>

      {/* Logo Central */}
      <div className="flex-grow flex justify-center">
        <Link href="/" className="flex items-center gap-4 cursor-pointer group">
          <div className="relative">
            <div className="absolute inset-0 bg-[#FF0000] blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-700" />
            <Image 
              src="/logo.png" 
              alt="Sikk Icon" 
              width={sticky ? 45 : 60} 
              height={sticky ? 45 : 60} 
              className="relative z-10 transition-all duration-500 group-hover:scale-110 object-contain"
            />
          </div>

          <div className="flex flex-col items-start">
            <h1 className={`text-white font-black italic tracking-tighter leading-none group-hover:text-[#FF0000] transition-all duration-500 ${sticky ? "text-2xl" : "text-4xl"}`}>
              SIKK
            </h1>
            <span className={`uppercase font-bold tracking-[0.4em] text-zinc-500 transition-all ${sticky ? "text-[8px] mt-0" : "text-[10px] mt-1"}`}>
              Bicycles
            </span>
          </div>
        </Link>
      </div>

      {/* Icônes de droite */}
      <div className="flex-1 flex justify-end gap-8 items-center">
        <Link 
            href="/login" 
            className="text-white hover:text-[#FF0000] transition-all hover:scale-110 flex items-center justify-center"
            >
            <HiOutlineUser className="w-7 h-7" />
        </Link>
        
        {/* BOUTON PANIER - Déclenche l'ouverture du CartSidebar */}
        <button 
          onClick={openCart}
          className="relative text-white hover:text-[#FF0000] transition-all group hover:scale-110"
        >
          <HiOutlineShoppingCart className="w-7 h-7 group-hover:drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]" />
          {cartItemsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#FF0000] text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full border border-black text-white shadow-[0_0_8px_rgba(255,0,0,0.5)]">
              {cartItemsCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <header className="w-full font-sans relative z-[100]">
      {/* Barre d'annonce */}
      <div className="relative z-10">
        <div className="bg-[#FF0000] text-white py-2 px-6 flex justify-between items-center text-[11px] font-black uppercase tracking-widest border-b border-black/10">
          <div className="flex-1 hidden md:block"></div>
          <div className="flex items-center text-center">
            <span className="drop-shadow-sm">
              WE PICK UP THE PHONE! <a href="tel:4802704455" className="hover:underline">480-270-4455</a>
            </span>
          </div>
          <div className="flex-1 flex justify-end items-center gap-5">
            <FaInstagram className="w-4 h-4 cursor-pointer hover:scale-125 transition-transform" />
            <FaFacebookF className="w-4 h-4 cursor-pointer hover:scale-125 transition-transform" />
            <FaYoutube className="w-4 h-4 cursor-pointer hover:scale-125 transition-transform" />
            <FaTiktok className="w-4 h-4 cursor-pointer hover:scale-125 transition-transform" />
          </div>
        </div>

        <MainNavContent sticky={false} />
      </div>

      {/* Barre Sticky */}
      <AnimatePresence>
        {isSticky && (
          <motion.div
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 w-full z-[100]"
          >
            <MainNavContent sticky={true} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Menus latéraux */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}