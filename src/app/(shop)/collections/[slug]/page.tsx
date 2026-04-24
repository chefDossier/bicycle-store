import { notFound } from "next/navigation";
import CollectionHero from "@/components/best-sellers/BestSellersHero";
import ProductGrid from "@/components/best-sellers/products/ProductGrid";
import { COLLECTIONS_CONFIG } from "@/data/collections";
import { PRODUCTS, FEATURED_BIKES } from "@/data"; // Importe tes données brutes
import Accessories from "@/components/ui/Accessories";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";

export default async function DynamicCollectionPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params;
  
  // 1. On récupère TOUS les produits pour vérifier si la collection existe réellement
  const allProducts = [...PRODUCTS, ...FEATURED_BIKES];
  
  // On trouve les produits qui matchent le slug (soit par type, soit par catégorie)
  const collectionProducts = allProducts.filter(p => 
    p.type?.toLowerCase().replace(/\s+/g, "-") === slug
  );

  // 2. On tente de récupérer la config statique
  const staticConfig = COLLECTIONS_CONFIG[slug];

  // 3. LOGIQUE DE FALLBACK (Secours)
  // Si on n'a pas de config, on construit une config dynamique
  const config = staticConfig || {
    title: slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
    image: collectionProducts[0]?.img || (collectionProducts[0]?.images ? collectionProducts[0].images[0] : "/images/placeholder.jpg"),
    description: `Explore our premium selection of ${slug.replace("-", " ")} engineered for performance.`
  };

  // 4. On ne lance le notFound que si la collection est VRAIMENT vide dans la base de données
  if (collectionProducts.length === 0 && !staticConfig) {
    console.error("Collection vide et sans config :", slug);
    notFound();
  }

  return (
    <main key={slug} className="bg-black min-h-screen">
      {/* Hero : utilise soit la belle image de config, soit l'image du 1er produit trouvé */}
      <CollectionHero 
        title={config.title} 
        imageSrc={config.image} 
      />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* Section Description dynamique ou statique */}
        {config.description && (
          <div className="mb-20 text-center">
            <p className="text-zinc-500 text-xs md:text-sm font-bold uppercase tracking-[0.2em] max-w-3xl mx-auto leading-relaxed italic">
              {config.description}
            </p>
            <div className="h-[1px] w-16 bg-red-600/50 mx-auto mt-10 shadow-[0_0_10px_rgba(220,38,38,0.3)]" />
          </div>
        )}

        {/* Grille de produits : elle filtrera d'elle-même via le slug */}
        <ProductGrid collectionSlug={slug} />
      </div>

      {/* Section Accessories */}
      <div className="mt-32 px-4 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div className="h-[1px] flex-1 bg-zinc-900 hidden md:block mb-3" />
          
          <Link 
            href="/collections/accessories"
            className="group flex items-center gap-4 px-6 py-3 border border-zinc-800 rounded-full hover:border-red-600 transition-all duration-500"
          >
            <span className="text-zinc-500 group-hover:text-white text-[10px] font-black uppercase tracking-[0.3em] transition-colors">
              View All Accessories
            </span>
            <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-red-600 transition-colors">
              <HiArrowRight className="text-white text-sm transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>

        <Accessories />
      </div>
    </main>
  );
}