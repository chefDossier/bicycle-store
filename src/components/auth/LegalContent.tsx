"use client";

import Link from "next/link";
import { LEGAL_CONTENT } from "@/constants/legalText";

interface Props {
  onSwitchView?: (view: "privacy" | "terms" | "login") => void;
}

/**
 * Fonction de formatage universelle pour détecter les emails et les liens internes
 */
const formatLegalText = (text: string) => {
  // Regex pour l'email
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi;
  
  // Découpage par email d'abord
  const parts = text.split(emailRegex);

  return parts.map((part, index) => {
    // 1. Rendu des Emails cliquables
    if (emailRegex.test(part)) {
      return (
        <a 
          key={`email-${index}`} 
          href={`mailto:${part}`} 
          className="text-red-600 hover:text-red-400 font-bold underline decoration-red-900/30 underline-offset-4 transition-all"
        >
          {part}
        </a>
      );
    }

    // 2. Détection dynamique des Politiques (Privacy & Refund)
    const hasPrivacy = part.includes("Privacy Notice");
    const hasRefund = part.includes("Refund Policy");

    if (hasPrivacy || hasRefund) {
      const triggerText = hasPrivacy ? "Privacy Notice" : "Refund Policy";
      const href = hasPrivacy ? "/policies/privacy-policy" : "/policies/refund-policy";
      
      const subParts = part.split(triggerText);

      return (
        <span key={`link-${index}`}>
          {subParts[0]}
          <Link 
            href={href}
            className="text-red-600 hover:text-red-400 font-bold underline decoration-red-900/50 underline-offset-4 transition-all"
          >
            {triggerText}
          </Link>
          {subParts[1]}
        </span>
      );
    }

    return part;
  });
};

export const PrivacyContent = ({ onSwitchView }: Props) => {
  return (
    <div className="space-y-10 text-zinc-400 leading-relaxed text-[15px]">
      {/* Introduction */}
      <div className="space-y-4">
        {LEGAL_CONTENT.privacy.intro.map((p, i) => (
          <p key={i}>{formatLegalText(p)}</p>
        ))}
      </div>

      {/* Sections détaillées */}
      {LEGAL_CONTENT.privacy.sections.map((section, idx) => (
        <div 
          key={idx} 
          className="space-y-4 border-l border-zinc-900 pl-6 hover:border-red-600/30 transition-colors duration-500"
        >
          <h3 className="text-white font-black text-sm uppercase tracking-[0.2em]">
            {section.title}
          </h3>
          {section.content.map((paragraph, pIdx) => (
            <p key={pIdx} className="text-sm">
              {formatLegalText(paragraph)}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
};

export const TermsContent = () => {
  return (
    <div className="space-y-10 text-zinc-400 leading-relaxed text-[15px]">
      {/* Overview */}
      <div className="space-y-6">
        <h2 className="text-white font-black text-3xl uppercase italic tracking-tighter shadow-sm">
          {LEGAL_CONTENT.terms.overview.title}
        </h2>
        {LEGAL_CONTENT.terms.overview.content.map((p, i) => (
          <p key={i} className="text-zinc-400">{formatLegalText(p)}</p>
        ))}
      </div>

      {/* Sections Numérotées */}
      <div className="space-y-12">
        {LEGAL_CONTENT.terms.sections.map((s) => (
          <div key={s.id} className="space-y-4 group">
            <h4 className="text-zinc-100 font-bold uppercase text-[13px] tracking-[0.15em] group-hover:text-red-600 transition-colors">
              {s.title}
            </h4>
            <div className="space-y-3">
              {s.content.map((p, i) => (
                <p key={i} className="text-[14px] text-zinc-500 group-hover:text-zinc-400 transition-colors">
                  {formatLegalText(p)}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};