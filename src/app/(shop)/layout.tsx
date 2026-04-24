import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DiscountBanner from "@/components/ui/DiscountBanner"; // Ajuste le chemin selon ton dossier

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      
      <main className="flex-grow">
        {children}
      </main>

      <Footer />

      {/* Composant flottant furtif */}
      <DiscountBanner />
    </div>
  );
}