"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const FAQS = [
  {
    question: "Those Handlebars are too tall!",
    answer: "The pictures make the bars look high but they are a medium 15\" Ape bars on the mens frames. They are set up to keep your back straight upright riding position."
  },
  {
    question: "How long for shipping?",
    answer: "We take pride in getting your orders out the door ASAP. We ship everything the same day or following business day. Nationwide UPS transit times are 3-5 business day."
  },
  {
    question: "Are those fat tires hard to pedal?",
    answer: "With the 7 speed gearing the first few gears are really easy. The fat tires have a smooth feel and roll great when the correct PSI."
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-black py-24 px-4 md:px-10 border-t border-zinc-900">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white mb-4">
            FAQs
          </h2>
          <div className="h-1 w-20 bg-[#FF0000] mx-auto" />
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index}
              className="group border border-zinc-900 bg-[#080808] transition-all duration-300 hover:border-zinc-700"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-sm md:text-base font-black uppercase tracking-widest text-white group-hover:text-[#FF0000] transition-colors">
                  {faq.question}
                </span>
                
                {/* Icône avec propagation de couleur vive au survol */}
                <div className={`relative p-2 rounded-full transition-transform duration-500 ${openIndex === index ? "rotate-180" : ""}`}>
                  <div className="absolute inset-0 bg-[#FF0000] blur-md opacity-0 group-hover:opacity-20 transition-opacity" />
                  <FiChevronDown className="relative z-10 text-xl text-zinc-500 group-hover:text-white" />
                </div>
              </button>

              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="p-6 pt-0 text-zinc-400 text-sm font-medium leading-relaxed border-t border-zinc-900/50">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}