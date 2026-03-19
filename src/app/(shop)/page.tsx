import Hero from "@/components/Hero";
import Products from "@/components/ui/ProductGrid";
import Features from "@/components/ui/Features";
import WhySikk from "@/components/ui/WhySikk";
import FeaturedBikes from "@/components/ui/FeaturedBikes";
import AboutSection from "@/components/ui/AboutSection";
import BikeComparison from "@/components/ui/BikeComparison";
import Accessories from "@/components/ui/Accessories";
import SikkFamily from "@/components/ui/SikkFamily";
import FinalCTA from "@/components/ui/FinalCTA";
import FaqSection from "@/components/ui/FaqSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">  
      {/* 1. L'entrée en matière */}
      <Hero />
      
      <div className="relative z-10 bg-black">
        {/* 2. Navigation par catégories rapides */}
        <Products />  
        
        {/* 3. Réassurance immédiate (Shipping, Warranty...) */}
        <Features /> 
        
        {/* 4. L'argumentaire de vente technique */}
        <WhySikk /> 
        
        {/* 5. Le Showroom dynamique (Slider/Grid) */}
        <FeaturedBikes />
        
        {/* 6. L'histoire et l'ADN (Vidéo) */}
        <AboutSection />
        
        {/* 7. Aide au choix du modèle */}
        <BikeComparison />

        {/* 8. Upselling avec les accessoires */}
        <Accessories />

        {/* 9. Questions Fréquentes */}
        
        <FaqSection /> {/* Section FAQ ajoutée ici */}

        {/* 10. Preuve sociale et communauté */}
        <SikkFamily />

        {/* 11. Appel à l'action final */}
        <FinalCTA />
      </div>
    </main>
  );
}