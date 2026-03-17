"use client";

import { useState } from "react";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";
import { motion } from "framer-motion";

interface LoginFormProps {
  onShowTerms: () => void;
}

export default function LoginForm({ onShowTerms }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-[448px] bg-[#0A0A0A] rounded-[2.5rem] p-10 flex flex-col items-center relative border border-zinc-800/50 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
    >
      {/* Effet de lueur d'arrière-plan subtil */}
      <div className="absolute -top-20 -left-20 w-40 h-40 bg-red-600/10 blur-[100px] pointer-events-none" />
      
      {/* Logo avec animation de pulsation douce */}
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="mb-10 p-3 bg-gradient-to-b from-zinc-800 to-black rounded-2xl border border-zinc-700/50 shadow-inner"
      >
        <Image src="/logo.png" alt="SIKK" width={48} height={48} className="object-contain" />
      </motion.div>

      <div className="w-full text-center mb-10">
        <h1 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">
          Welcome back
        </h1>
        <p className="text-zinc-500 text-sm font-medium">
          Enter your details to access your account
        </p>
      </div>

      <div className="w-full space-y-5">
        {/* Social Auth - Version épurée */}
        <motion.button 
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-white text-black py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          <FcGoogle size={22} />
          <span className="text-[15px]">Continue with Google</span>
        </motion.button>

        <div className="relative flex items-center py-4">
          <div className="flex-grow border-t border-zinc-900"></div>
          <span className="flex-shrink mx-6 text-zinc-700 text-[10px] font-black uppercase tracking-[0.3em]">OR</span>
          <div className="flex-grow border-t border-zinc-900"></div>
        </div>

        {/* Input avec état de focus dynamique */}
        <div className="relative group">
          <motion.div 
            animate={{ 
              opacity: isFocused ? 1 : 0,
              scale: isFocused ? 1 : 0.95 
            }}
            className="absolute -inset-[1px] bg-gradient-to-r from-red-600 to-red-900 rounded-2xl blur-[2px] z-0"
          />
          <input
            type="email"
            value={email}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="relative w-full bg-[#0F0F0F] border border-zinc-800 rounded-2xl p-4 text-white outline-none placeholder:text-zinc-600 transition-all z-10"
          />
        </div>

        {/* Bouton Action Principal */}
        <motion.button 
          disabled={!email}
          whileHover={email ? { scale: 1.02, backgroundColor: "#E60000" } : {}}
          whileTap={email ? { scale: 0.98 } : {}}
          className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg ${
            email 
              ? "bg-[#FF0000] text-white shadow-red-900/20" 
              : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
          }`}
        >
          Continue
        </motion.button>
      </div>

      {/* Footer link avec micro-interaction */}
      <div className="mt-10 flex flex-col items-center gap-2">
        <p className="text-zinc-600 text-[11px] font-medium">
          By continuing, you agree to our
        </p>
        <button 
          onClick={onShowTerms} 
          className="text-white text-[11px] font-bold underline decoration-zinc-700 underline-offset-4 hover:decoration-red-600 transition-all"
        >
          Terms of service
        </button>
      </div>
    </motion.div>
  );
}