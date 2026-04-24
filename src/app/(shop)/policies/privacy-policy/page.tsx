import { PrivacyContent } from "@/components/auth/LegalContent";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-20 font-sans">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-12 group"
        >
          <HiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-widest">Back to store</span>
        </Link>

        <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-16 border-b border-zinc-900 pb-8">
          Privacy Policy
        </h1>

        <PrivacyContent />
      </div>
    </main>
  );
}