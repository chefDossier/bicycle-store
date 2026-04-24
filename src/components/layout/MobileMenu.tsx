"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineXMark, HiChevronDown } from "react-icons/hi2";
import { FaInstagram, FaFacebookF, FaYoutube, FaTiktok } from "react-icons/fa";
import Link from "next/link";
import { useEffect, useState } from "react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [isBikesOpen, setIsBikesOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Liste synchronisée avec COLLECTIONS_CONFIG
  const bikeSubItems = [
    { 
        name: "UFO SS Aluminum 7 Speed Fat Tire Cruisers", 
        slug: "ufo-ss-aluminum" 
    },
    { 
        name: "UFO 7 Speed Fat Tire Cruisers", 
        slug: "ufo-7-speed" 
    },
    { 
        name: "Wide Ride SS Aluminum Frame Single Speeds", 
        slug: "wide-ride-ss" 
    },
    { 
        name: "Wide Ride 3.0 Tire Cruisers", 
        slug: "wide-ride-3-0" 
    },
  ];

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Best Sellers", href: "/collections/best-sellers" },
    { name: "Shop All Bikes", href: "#", hasSub: true },
    { name: "Accessories", href: "/collections/accessories" },
    { name: "Sikk Apparel", href: "/collections/apparel" },
    { name: "All Products", href: "/collections/all" },
    { name: "Contact", href: "/contact" },
    { name: "Refund Policy", href: "/policies/refund-policy" },
  ];

  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
        }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 z-[150]"
      />

      {/* Menu Panel */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: isOpen ? 0 : "-100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed top-0 left-0 h-full w-full max-w-[400px] bg-black z-[200] flex flex-col shadow-[10px_0_50px_rgba(0,0,0,0.5)]"
      >
        <div className="flex justify-end p-6">
          <button
            onClick={onClose}
            className="text-white hover:text-[#FF0000] transition-colors p-2"
          >
            <HiOutlineXMark className="w-9 h-9" />
          </button>
        </div>

        <nav className="flex-grow overflow-y-auto px-8 py-4 custom-scrollbar">
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item.name} className="border-b border-zinc-900 last:border-0">
                {item.hasSub ? (
                  <div className="flex flex-col">
                    <button
                      onClick={() => setIsBikesOpen(!isBikesOpen)}
                      className="flex justify-between items-center py-5 text-xl font-black uppercase italic tracking-tighter text-white hover:text-[#FF0000] transition-colors text-left"
                    >
                      {item.name}
                      <motion.div
                        animate={{ rotate: isBikesOpen ? 180 : 0 }}
                        className="text-zinc-500"
                      >
                        <HiChevronDown className="w-6 h-6" />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {isBikesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden bg-[#050505]"
                        >
                          <ul className="pb-6 space-y-4">
                            {bikeSubItems.map((sub) => (
                              <li key={sub.slug}>
                                <Link
                                  href={`/collections/${sub.slug}`}
                                  onClick={onClose}
                                  className="block text-[15px] font-bold text-zinc-300 hover:text-white transition-colors leading-snug"
                                >
                                  {sub.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex justify-between items-center py-5 text-xl font-black uppercase italic tracking-tighter text-white hover:text-[#FF0000] transition-colors"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-8 pb-10">
              <Link
                href="/login"
                className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-colors"
              >
                Log in
              </Link>
            </li>
          </ul>
        </nav>

        {/* Social Icons */}
        <div className="grid grid-cols-4 border-t border-zinc-900">
          {[
            { Icon: FaInstagram, href: "#" },
            { Icon: FaFacebookF, href: "#" },
            { Icon: FaYoutube, href: "#" },
            { Icon: FaTiktok, href: "#" },
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              className="flex justify-center items-center py-8 border-r border-zinc-900 hover:bg-[#FF0000]/5 hover:text-[#FF0000] transition-all"
            >
              <social.Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </motion.div>
    </>
  );
}