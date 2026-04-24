"use client";

import Image from "next/image";

interface LoginFormProps {
  // On renomme ici pour correspondre à l'appel dans AuthPage
  onShowTerms: () => void; 
}

export default function LoginForm({ onShowTerms }: LoginFormProps) {
  return (
    <div className="w-full max-w-[440px] bg-zinc-900/40 p-10 rounded-[2.5rem] border border-zinc-800/50 shadow-2xl backdrop-blur-md">
      {/* Logo SIKK */}
      <div className="flex justify-center mb-8">
        <Image 
          src="/logo.png" 
          alt="Sikk Logo" 
          width={120} 
          height={40} 
          className="h-10 w-auto" 
        />
      </div>

      <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">Sign in</h1>
      <p className="text-zinc-500 text-sm mb-8 font-medium">Sign in or create an account</p>

      <div className="space-y-4">
        {/* Shop Pay Button */}
        <button className="w-full bg-[#5C4DFF] hover:bg-[#4A3ED9] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]">
          Continue with <span className="font-black italic tracking-tighter text-lg">shop</span>
        </button>

        <div className="relative flex items-center py-4">
          <div className="flex-grow border-t border-zinc-800/60"></div>
          <span className="flex-shrink mx-4 text-zinc-600 text-[10px] uppercase tracking-[0.3em] font-black">or</span>
          <div className="flex-grow border-t border-zinc-800/60"></div>
        </div>

        {/* Email Input */}
        <input
          type="email"
          placeholder="Email"
          className="w-full bg-black/50 border border-zinc-800 rounded-xl p-4 text-white placeholder:text-zinc-700 focus:border-red-600 outline-none transition-all focus:ring-1 focus:ring-red-600/20"
        />

        {/* Submit Button */}
        <button className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-black uppercase tracking-[0.2em] text-sm transition-all hover:shadow-[0_0_20px_rgba(220,38,38,0.2)] active:scale-[0.98]">
          Continue
        </button>
      </div>

      {/* Legal Link */}
      <p className="text-zinc-500 text-[10px] text-center mt-8 leading-relaxed px-4 font-bold uppercase tracking-widest">
        By continuing, you agree to our{" "}
        <button 
          type="button"
          onClick={onShowTerms} 
          className="text-zinc-300 underline underline-offset-4 hover:text-red-500 transition-colors"
        >
          Terms of service
        </button>
      </p>
    </div>
  );
}