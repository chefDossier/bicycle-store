"use client";

import { Suspense } from "react";
import CheckoutView from "@/components/ui/Checkout"; // Ajuste le chemin selon ton projet
import Navbar from "@/components/layout/Navbar"; // Optionnel : si tu veux garder la nav

export default function CheckoutPage() {
  return (
    <main className="bg-black min-h-screen">
      {/* On peut choisir d'afficher ou non la Navbar ici */}
      <Navbar /> 
      
      {/* Suspense est obligatoire pour useSearchParams dans Next.js 13/14/15 */}
      <Suspense fallback={
        <div className="h-screen w-full flex items-center justify-center bg-black text-white italic font-black uppercase tracking-widest">
          Loading Checkout...
        </div>
      }>
        <CheckoutView />
      </Suspense>
    </main>
  );
}