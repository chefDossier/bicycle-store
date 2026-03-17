"use client";

import { useState } from "react";
import { HiXMark } from "react-icons/hi2";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { TermsContent, PrivacyContent } from "@/components/auth/LegalContent";
import LoginForm from "@/components/auth/LoginForm";

export default function AuthPage() {
  // On gère les trois états de vue
  const [view, setView] = useState<"login" | "terms" | "privacy">("login");

  const fadeVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 15, 
      scale: 0.98 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.5, 
        ease: [0.23, 1, 0.32, 1] as const 
      } 
    },
    exit: { 
      opacity: 0, 
      y: -15, 
      scale: 0.98,
      transition: { duration: 0.3, ease: "easeIn" } 
    }
  };

  return (
    <main className="min-h-screen w-full bg-black flex flex-col items-center justify-center p-4 relative font-sans selection:bg-red-500/30 overflow-hidden">
      
      <AnimatePresence mode="wait">
        {view === "login" ? (
          <motion.div
            key="login-view"
            variants={fadeVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full flex justify-center"
          >
            {/* On passe setView pour que le bouton "Terms" du login fonctionne */}
            <LoginForm onShowTerms={() => setView("terms")} />
          </motion.div>
        ) : (
          /* --- MODAL LÉGAL (Partagée pour Terms et Privacy) --- */
          <motion.div
            key="legal-view"
            variants={fadeVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-[620px] h-[80vh] bg-[#080808] border border-zinc-800/60 rounded-[2.5rem] flex flex-col overflow-hidden shadow-[0_0_50px_-12px_rgba(255,0,0,0.15)]"
          >
            {/* Header de la Modal */}
            <div className="flex justify-between items-center px-10 py-8 border-b border-zinc-900 bg-black/40 backdrop-blur-xl">
              <h2 className="text-[26px] font-bold text-white tracking-tight">
                {view === "terms" ? "Terms of service" : "Privacy policy"}
              </h2>
              <button 
                onClick={() => setView("login")} 
                className="text-zinc-500 hover:text-white transition-all p-2 hover:bg-zinc-900 rounded-full hover:rotate-90 duration-300"
              >
                <HiXMark size={28} />
              </button>
            </div>
            
            {/* Zone de contenu Scrollable */}
            <div className="flex-grow overflow-y-auto px-10 py-10 custom-scrollbar bg-transparent">
                {view === "terms" ? (
                    <TermsContent />
                ) : (
                    <PrivacyContent onSwitchView={(v) => setView(v)} />
                )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER FIXE */}
      <footer className="absolute bottom-10 z-10">
        <button 
          onClick={() => setView(view === "privacy" ? "login" : "privacy")}
          className="text-zinc-600 hover:text-red-500 text-[10px] font-bold transition-all uppercase tracking-[0.4em] hover:tracking-[0.5em]"
        >
          {view === "privacy" ? "Back to sign in" : "Privacy policy"}
        </button>
      </footer>
    </main>
  );
}