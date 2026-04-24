import ContactForm from "@/components/ui/ContactForm";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";

export const metadata = {
  title: "Contact Us | SIKK Bicycles",
  description: "Get in touch with SIKK Bicycles for any questions about our custom fat tire cruisers.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black">
      {/* Navigation de secours / Retour au store */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-12">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors group"
        >
          <div className="h-8 w-8 rounded-full border border-zinc-900 flex items-center justify-center group-hover:border-red-600 transition-colors">
            <HiArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">
            Back to store
          </span>
        </Link>
      </div>

      {/* Appel du composant Formulaire */}
      <ContactForm />
      
      {/* Optionnel : Une petite section map ou horaire peut être ajoutée ici plus tard */}
    </main>
  );
}