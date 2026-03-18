import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CartSidebar from "@/components/ui/CardSidebar"; // Ajuste le chemin selon ton projet

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VELOX | Dominez la route",
  description: "Bicyclettes de haute performance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-brand-dark text-white custom-scrollbar font-sans`}
      >
        {/* Le CartSidebar est placé ici pour être accessible sur toutes les pages */}
        <CartSidebar />
        
        <main>
          {children}
        </main>

        {/* Tu pourrais aussi ajouter ton Footer ici plus tard */}
      </body>
    </html>
  );
}