import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SIKK BICYCLES | Quality Fat tyre Beach cruisers",
  description: "SIKK Fat tyre Beach cruisers, shop top quality bikes with unbeatable prices. Explore our collection of stylish and durable bicycles designed for all fields. Ride in style with SIKK BICYCLES.",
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
        <main>
          {children}
        </main>

        {/* Le Footer pourra être ajouté ici ultérieurement */}
      </body>
    </html>
  );
}