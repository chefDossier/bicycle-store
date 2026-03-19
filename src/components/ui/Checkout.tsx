"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineShieldCheck, HiChevronLeft } from "react-icons/hi2";

export default function CheckoutView() {
  const searchParams = useSearchParams();
  
  const productData = {
    id: searchParams.get("id") || "",
    name: searchParams.get("name") || "Product",
    price: parseFloat(searchParams.get("price") || "0"),
    img: searchParams.get("img") || "",
    color: searchParams.get("color") || "Standard",
  };

  const [quantity, setQuantity] = useState(1);
  // Par défaut sur Bank Transfer pour appliquer la remise immédiatement
  const [paymentMethod, setPaymentMethod] = useState<"zelle" | "bank_transfer" | "card">("bank_transfer");

  // Calculs financiers : 10% de remise UNIQUEMENT sur bank_transfer
  const subtotal = productData.price * quantity;
  const hasDiscount = paymentMethod === "bank_transfer";
  const discount = hasDiscount ? subtotal * 0.10 : 0;
  const total = subtotal - discount;

  const policies = [
    { name: "Refund policy", href: "/policies/refund-policy" },
    { name: "Shipping", href: "/policies/shipping-policy" },
    { name: "Privacy policy", href: "/policies/privacy-policy" },
    { name: "Terms of service", href: "/policies/term-of-service" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col">
      <div className="flex-grow p-4 md:p-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* COLONNE GAUCHE : FORMULAIRE */}
          <div className="lg:col-span-7 space-y-10">
            <Link href={`/products/${productData.id}`} className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-xs uppercase font-bold tracking-widest">
              <HiChevronLeft /> Back to product
            </Link>

            <section>
              <h2 className="text-xl font-black uppercase italic tracking-tighter mb-6 border-b border-zinc-800 pb-2 text-[#FF0000]">Contact Information</h2>
              <div className="grid grid-cols-1 gap-4">
                <input type="email" placeholder="Email or mobile phone number" className="w-full bg-black border border-zinc-800 p-4 text-sm outline-none focus:border-[#FF0000] transition-colors placeholder:text-zinc-600" />
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="news" className="accent-[#FF0000] w-4 h-4" />
                  <label htmlFor="news" className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Keep me up to date on new products and sales</label>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-black uppercase italic tracking-tighter mb-6 border-b border-zinc-800 pb-2 text-[#FF0000]">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="First name" className="bg-black border border-zinc-800 p-4 text-sm outline-none focus:border-[#FF0000] placeholder:text-zinc-600" />
                <input type="text" placeholder="Last name" className="bg-black border border-zinc-800 p-4 text-sm outline-none focus:border-[#FF0000] placeholder:text-zinc-600" />
                <input type="text" placeholder="Address" className="col-span-2 bg-black border border-zinc-800 p-4 text-sm outline-none focus:border-[#FF0000] placeholder:text-zinc-600" />
                <input type="text" placeholder="City" className="bg-black border border-zinc-800 p-4 text-sm outline-none focus:border-[#FF0000] placeholder:text-zinc-600" />
                <input type="text" placeholder="ZIP code" className="bg-black border border-zinc-800 p-4 text-sm outline-none focus:border-[#FF0000] placeholder:text-zinc-600" />
                <input type="tel" placeholder="Phone" className="col-span-2 bg-black border border-zinc-800 p-4 text-sm outline-none focus:border-[#FF0000] placeholder:text-zinc-600" />
              </div>
            </section>

            <section>
              <h2 className="text-xl font-black uppercase italic tracking-tighter mb-6 border-b border-zinc-800 pb-2 text-[#FF0000]">Payment Method</h2>
              <div className="border border-zinc-800 divide-y divide-zinc-800 rounded-sm overflow-hidden">
                
                {/* Option Carte : DISABLED */}
                <div className="flex items-center justify-between p-5 opacity-30 cursor-not-allowed bg-zinc-900/10 grayscale">
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 border border-zinc-700 rounded-full" />
                    <div className="flex flex-col">
                      <span className="text-xs font-black uppercase tracking-widest text-zinc-500">Credit Card</span>
                      <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#FF0000]">Coming Soon</span>
                    </div>
                  </div>
                </div>

                {/* Option Bank Transfer : AVEC DISCOUNT */}
                <label className={`flex items-center justify-between p-5 cursor-pointer transition-colors ${paymentMethod === 'bank_transfer' ? 'bg-zinc-900/50' : 'hover:bg-zinc-900/30'}`}>
                  <div className="flex items-center gap-4">
                    <input type="radio" name="pay" checked={paymentMethod === 'bank_transfer'} onChange={() => setPaymentMethod('bank_transfer')} className="accent-[#FF0000] w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-widest">Bank Wire Transfer</span>
                  </div>
                  <span className="text-[9px] bg-[#FF0000] px-2 py-0.5 font-black italic shadow-[0_0_10px_rgba(255,0,0,0.3)] text-white">
                    -10% DISCOUNT
                  </span>
                </label>

                {/* Option Zelle : SANS DISCOUNT */}
                <label className={`flex items-center justify-between p-5 cursor-pointer transition-colors ${paymentMethod === 'zelle' ? 'bg-zinc-900/50' : 'hover:bg-zinc-900/30'}`}>
                  <div className="flex items-center gap-4">
                    <input type="radio" name="pay" checked={paymentMethod === 'zelle'} onChange={() => setPaymentMethod('zelle')} className="accent-[#FF0000] w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-widest">Zelle Transfer</span>
                  </div>
                </label>
              </div>

              {/* Instructions contextuelles */}
              <div className="mt-4 p-4 bg-zinc-900/40 border border-zinc-800 border-l-[#FF0000] border-l-2 italic text-[10px] text-zinc-400 uppercase tracking-tighter leading-relaxed">
                Instructions for the <span className="text-white font-bold">{paymentMethod.replace('_', ' ')}</span> will be sent to your email immediately after clicking "Pay Now".
              </div>
            </section>

            <button className="w-full bg-[#FF0000] py-6 text-sm font-black uppercase tracking-[0.4em] hover:bg-red-700 transition-all shadow-[0_15px_40px_rgba(255,0,0,0.2)] active:scale-[0.98]">
              Pay now
            </button>
          </div>

          {/* COLONNE DROITE : RÉCAPITULATIF */}
          <div className="lg:col-span-5 bg-zinc-900/20 p-8 border border-zinc-800 h-fit lg:sticky lg:top-10">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 mb-8 flex items-center gap-2">
              <div className="w-1 h-1 bg-[#FF0000]" /> Order Summary
            </h2>
            
            <div className="flex gap-6 mb-8">
              <div className="relative w-28 h-28 bg-zinc-950 border border-zinc-800 rounded-sm overflow-hidden flex-shrink-0">
                {productData.img && (
                  <Image src={productData.img} alt={productData.name} fill className="object-contain p-2" />
                )}
                <span className="absolute -top-1 -right-1 bg-[#FF0000] text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full font-black">
                  {quantity}
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-sm font-black uppercase italic leading-tight tracking-tighter">{productData.name}</h3>
                <p className="text-[9px] text-zinc-500 mt-1 uppercase font-bold tracking-widest">Color: {productData.color}</p>
                
                <div className="flex items-center gap-6 mt-4">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-zinc-500 hover:text-white transition-colors">-</button>
                  <span className="text-[10px] font-black tracking-widest">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="text-zinc-500 hover:text-white transition-colors">+</button>
                </div>
              </div>
              <p className="text-sm font-black italic tracking-tighter">${subtotal.toLocaleString()}</p>
            </div>

            <div className="space-y-4 border-t border-zinc-800 pt-6">
              <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                <span className="text-zinc-500">Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-[#00FF00]">
                  <span>Bank Transfer Discount (10%)</span>
                  <span>-${discount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                <span className="text-zinc-500">Shipping</span>
                <span className="text-[9px] italic text-zinc-400">Calculated next step</span>
              </div>
              
              <div className="flex justify-between items-end border-t border-zinc-800 pt-8 mt-4">
                <div className="flex flex-col">
                  <span className="text-2xl font-black uppercase italic tracking-tighter leading-none">Total</span>
                  <span className="text-[8px] text-zinc-600 uppercase font-black tracking-[0.2em] mt-1">USD • All taxes included</span>
                </div>
                <div className="text-right">
                  <span className="text-4xl font-black tracking-tighter text-white italic">
                    ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-10 p-4 bg-black border border-zinc-800 flex gap-4 items-center shadow-inner">
               <HiOutlineShieldCheck className="text-[#FF0000] flex-shrink-0" size={24} />
               <p className="text-[9px] text-zinc-500 leading-relaxed uppercase font-bold tracking-wider">
                 Secure encrypted transaction. Your data is protected by industry-standard SSL protocols.
               </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-zinc-900 py-10 px-4 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-x-8 gap-y-4 justify-start">
          {policies.map((policy) => (
            <Link 
              key={policy.name} 
              href={policy.href} 
              className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-[#FF0000] underline decoration-zinc-800 underline-offset-4 transition-all"
            >
              {policy.name}
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}