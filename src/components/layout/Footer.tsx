"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  FaInstagram, FaFacebookF, FaYoutube, FaTiktok, 
  FaEnvelope, FaPhoneAlt 
} from "react-icons/fa";
import { 
  SiAmericanexpress, 
  SiApplepay, 
  SiDiscover, 
  SiGooglepay, 
  SiMastercard, 
  SiPaypal, 
  SiShopify, 
  SiVisa 
} from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Configuration des liens d'information pour une maintenance facile
  const infoLinks = [
    { name: "Search", href: "#" },
    { name: "Privacy Policy", href: "/policies/privacy-policy" },
    { name: "Terms of Service", href: "/policies/terms-of-service" },
  ];

  return (
    <footer className="bg-black text-white pt-24 pb-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Top Section: Newsletter & Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Newsletter Column */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-6">Email Newsletter</h4>
            <p className="text-zinc-500 text-xs font-bold uppercase mb-8">
              Keep up to date on restocks & new products.
            </p>
            <form className="relative group max-w-md">
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="w-full bg-transparent border-b-2 border-zinc-800 py-4 pr-12 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-[#FF0000] transition-all"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-xl hover:text-[#FF0000] transition-colors">
                <FaEnvelope />
              </button>
            </form>
            
            {/* Social Icons - Propagation de couleur vive */}
            <div className="flex gap-6 mt-10">
              {[
                { Icon: FaInstagram, link: "#" },
                { Icon: FaFacebookF, link: "#" },
                { Icon: FaYoutube, link: "#" },
                { Icon: FaTiktok, link: "#" }
              ].map((social, i) => (
                <a key={i} href={social.link} className="relative group p-2">
                  <div className="absolute inset-0 bg-[#FF0000] blur-lg opacity-0 group-hover:opacity-40 transition-opacity" />
                  <social.Icon className="relative z-10 text-xl text-zinc-400 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Contact & Info Column */}
          <div className="flex flex-col md:flex-row justify-between gap-12">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Direct Contact</h4>
              <div className="space-y-4">
                <a href="tel:4802704455" className="flex items-center gap-3 text-sm font-black hover:text-[#FF0000] transition-colors">
                  <FaPhoneAlt className="text-[#FF0000]" /> 480-270-4455
                </a>
                <a href="mailto:SIKKBICYCLES@GMAIL.COM" className="flex items-center gap-3 text-sm font-black uppercase hover:text-[#FF0000] transition-colors">
                  <FaEnvelope className="text-[#FF0000]" /> SIKKBICYCLES@GMAIL.COM
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600">Information</h4>
              <ul className="space-y-4">
                {infoLinks.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-xs font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section: Branding & Payments */}
        <div className="pt-12 border-t border-zinc-900 flex flex-col items-center gap-10">
          
          {/* Logo central SIKK */}
          <div className="relative group">
            <div className="absolute inset-0 bg-white blur-3xl opacity-5 group-hover:opacity-10 transition-opacity" />
            <Image 
              src="/logo.png" 
              alt="SIKK Bicycles" 
              width={180} 
              height={64} 
              className="h-16 w-auto relative z-10"
            />
          </div>

          {/* Payment Methods - Visibilité accrue avec propagation de couleur douce */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 opacity-100 transition-all duration-500">
            <SiAmericanexpress className="text-3xl text-[#0070d1] drop-shadow-[0_0_12px_rgba(0,112,209,0.5)]" />
            <SiApplepay className="text-4xl text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
            <SiDiscover className="text-3xl text-[#ff6000] drop-shadow-[0_0_12px_rgba(255,96,0,0.5)]" />
            <SiGooglepay className="text-4xl text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
            <SiMastercard className="text-3xl text-[#eb001b] drop-shadow-[0_0_12px_rgba(235,0,27,0.5)]" />
            <SiPaypal className="text-3xl text-[#003087] drop-shadow-[0_0_12px_rgba(0,48,135,0.5)]" />
            <SiShopify className="text-3xl text-[#95bf47] drop-shadow-[0_0_12px_rgba(149,191,71,0.5)]" />
            <SiVisa className="text-3xl text-[#1a1f71] drop-shadow-[0_0_12px_rgba(26,31,113,0.5)]" />
          </div>

          {/* Copyright & Mankis Branding */}
          <div className="flex flex-col items-center gap-4">
            <a href="https://www.mankisglobal.com/" target="_blank" rel="noopener noreferrer">
              <div className="relative group flex flex-col items-center">
                <div className="absolute inset-0 bg-white blur-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
                <Image 
                  src="/mankis-logo.png" 
                  alt="Mankis Logo" 
                  width={100}
                  height={24}
                  className="h-6 w-auto opacity-40 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </a>

            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-zinc-600 text-center leading-loose">
              © {currentYear} SIKK BICYCLES. ALL RIGHTS RESERVED. <br />
              <span className="text-zinc-800 tracking-[0.2em]">
                Powered by <span className="text-zinc-500 hover:text-white transition-colors">mankis</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}