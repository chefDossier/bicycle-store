import { notFound } from "next/navigation";
import CollectionHero from "@/components/best-sellers/BestSellersHero";
import ProductGrid from "@/components/best-sellers/products/ProductGrid";
import { COLLECTIONS_CONFIG } from "@/data/collections";
import Accessories from "@/components/ui/Accessories";
import Link from "next/dist/client/link";
import { HiArrowRight } from "react-icons/hi";

export default async function DynamicCollectionPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  const config = COLLECTIONS_CONFIG[slug];

  if (!config) {
    console.error("Slug non trouvé :", slug);
    notFound();
  }

  return (
    <main key={slug} className="bg-black min-h-screen">
      {/* Hero épuré (pense à retirer l'affichage de la description dans le composant Hero lui-même) */}
      <CollectionHero 
        title={config.title} 
        imageSrc={config.image} 
      />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* Section Description : Affichée ici juste après le Hero */}
        {config.description && (
          <div className="mb-20 text-center">
            <p className="text-zinc-500 text-xs md:text-sm font-bold uppercase tracking-[0.2em] max-w-3xl mx-auto leading-relaxed italic">
              {config.description}
            </p>
            {/* Ligne de séparation subtile avec l'accent rouge Sikk */}
            <div className="h-[1px] w-16 bg-red-600/50 mx-auto mt-10 shadow-[0_0_10px_rgba(220,38,38,0.3)]" />
          </div>
        )}

        {/* Grille de produits */}
        <ProductGrid collectionSlug={slug} />
      </div>
        {/* Section Accessories avec Link */}
      {/* Section Accessories avec Link */}
        <div className="mt-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div className="h-[1px] flex-1 bg-zinc-900 hidden md:block mb-3" />
            
            <Link 
              href="/collections/accessories"
              className="group flex items-center gap-4 px-6 py-3 border border-zinc-800 rounded-full hover:border-red-600 transition-all duration-500"
            >
              <span className="text-zinc-500 group-hover:text-white text-[10px] font-black uppercase tracking-[0.3em] transition-colors">
                View All Collection
              </span>
              <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-red-600 transition-colors">
                <HiArrowRight className="text-white text-sm transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>

          {/* Appel standard (Affiche 4 par défaut) */}
          <Accessories />
        </div>
    </main>
  );
}