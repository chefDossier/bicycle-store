"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  HiOutlineEnvelope, // Remplace HiOutlineMail
  HiOutlinePhone, 
  HiOutlineUser, 
  HiOutlineChatBubbleBottomCenterText, 
  HiCheckCircle 
} from "react-icons/hi2";


export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulation d'envoi
    setTimeout(() => setStatus("success"), 2000);
  };

  return (
    <section className="bg-black text-white py-24 px-6 relative overflow-hidden">
      {/* Background Decor - Effet de profondeur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center mb-20 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 italic leading-none"
        >
          Get in <span className="text-red-600">Touch</span>
        </motion.h2>
        <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.5em] mb-12">
          Custom requests • Support • Collaboration
        </p>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 border-y border-zinc-900/50 py-8">
           <div className="group cursor-pointer">
              <p className="text-[10px] text-zinc-600 font-black uppercase mb-2 group-hover:text-red-600 transition-colors">Call the shop</p>
              <a href="tel:480-270-4455" className="text-lg font-black tracking-tighter">480.270.4455</a>
           </div>
           <div className="group cursor-pointer">
              <p className="text-[10px] text-zinc-600 font-black uppercase mb-2 group-hover:text-red-600 transition-colors">Send a wire</p>
              <a href="mailto:SIKKBICYCLES@GMAIL.COM" className="text-lg font-black tracking-tighter uppercase">Sikkbicycles@gmail.com</a>
           </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {status !== "success" ? (
          <motion.form 
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onSubmit={handleSubmit}
            className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 relative z-10"
          >
            {/* Input Name */}
            <InputField label="Full Name" icon={<HiOutlineUser />} type="text" placeholder="John Doe" />
            
            {/* Input Email */}
            <InputField label="Electronic Mail" icon={<HiOutlineEnvelope />} type="email" placeholder="john@sikk.com" />

            {/* Input Phone */}
            <div className="md:col-span-2">
              <InputField label="Phone Line" icon={<HiOutlinePhone />} type="tel" placeholder="+1 (480) 000-0000" />
            </div>

            {/* Message */}
            <div className="md:col-span-2 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-zinc-500">
                <HiOutlineChatBubbleBottomCenterText size={18} />
                <label className="text-[10px] font-black uppercase tracking-[0.4em]">Message Body</label>
              </div>
              <textarea 
                rows={5}
                required
                className="w-full bg-transparent border-b-2 border-zinc-800 px-0 py-4 text-lg font-medium focus:outline-none focus:border-red-600 transition-all resize-none placeholder:text-zinc-800"
                placeholder="Details about your custom build..."
              />
            </div>

            {/* Submit Button Section */}
            <div className="md:col-span-2 flex flex-col items-center mt-12">
              <motion.button
                type="submit"
                disabled={status === "loading"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative overflow-hidden bg-red-600 text-white font-black uppercase tracking-[0.5em] px-20 py-6 text-sm group"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-[-20deg]" />
                <span className="relative z-10">
                  {status === "loading" ? "Transmitting..." : "Send Message"}
                </span>
              </motion.button>
              
              <p className="mt-8 text-[8px] text-zinc-700 tracking-[0.3em] uppercase">
                Protected by military-grade encryption & hCaptcha
              </p>
            </div>
          </motion.form>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center py-20"
          >
            <div className="flex justify-center mb-6 text-red-600">
              <HiCheckCircle size={80} />
            </div>
            <h3 className="text-3xl font-black uppercase italic mb-4">Transmission Received</h3>
            <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest leading-relaxed">
              Our team is reviewing your request. <br /> Expect a response within 24 hours.
            </p>
            <button 
              onClick={() => setStatus("idle")}
              className="mt-10 text-xs font-black uppercase tracking-[0.3em] text-red-600 hover:text-white transition-colors"
            >
              Send another message
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Composant Interne pour les champs pour éviter la répétition (DRY)
function InputField({ label, icon, type, placeholder }: { label: string, icon: any, type: string, placeholder: string }) {
  return (
    <div className="flex flex-col gap-4 group">
      <div className="flex items-center gap-3 text-zinc-500 group-focus-within:text-red-600 transition-colors">
        {icon}
        <label className="text-[10px] font-black uppercase tracking-[0.4em]">{label}</label>
      </div>
      <input 
        required
        type={type} 
        placeholder={placeholder}
        className="w-full bg-transparent border-b-2 border-zinc-800 px-0 py-4 text-lg font-medium focus:outline-none focus:border-red-600 transition-all placeholder:text-zinc-800"
      />
    </div>
  );
}