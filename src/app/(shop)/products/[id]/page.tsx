"use client";

import { useParams, notFound } from "next/navigation";
import { PRODUCTS, FEATURED_BIKES } from "@/data";
import ProductDetailView from "@/components/ui/ProductDetailWiew";
import CollectionTypeGrid from "@/components/ui/CollectionTypesGrid";
import CollectionHero from "@/components/best-sellers/BestSellersHero"; // Import de ton composant réutilisable
import { useMemo, useEffect, useState } from "react";

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;
  const [recentlyViewed, setRecentlyViewed] = useState<any[]>([]);

  // 1. Fusion des sources de données
  const allProducts = useMemo(() => [...PRODUCTS, ...FEATURED_BIKES], []);

  // 2. Recherche du produit actuel
  const product = allProducts.find((p) => String(p.id) === id);

  // 3. 404 si inexistant
  if (!product) {
    return notFound();
  }

  // 4. Enrichissement des données
  const enrichedProduct = useMemo(() => ({
    ...product,
    images: product.images || [product.img],
    price: product.price || 1099.99,
    description: product.description || "High-quality SIKK engineering with custom fat tire geometry.",
    colors: product.colors || ["Chrome", "Matte Black", "Desert Sand"]
  }), [product]);

  // --- LOGIQUE : RECENTLY VIEWED (LocalStorage) ---
  useEffect(() => {
    const STORAGE_KEY = "sikk_history";
    const rawHistory = localStorage.getItem(STORAGE_KEY);
    let history = rawHistory ? JSON.parse(rawHistory) : [];

    const updatedHistory = [
      enrichedProduct,
      ...history.filter((p: any) => String(p.id) !== id)
    ].slice(0, 5);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    setRecentlyViewed(updatedHistory.filter((p: any) => String(p.id) !== id));
  }, [id, enrichedProduct]);

  // --- LOGIQUE : YOU MAY ALSO LIKE ---
  const youMayAlsoLike = useMemo(() => {
    return allProducts
      .filter(p => String(p.id) !== id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 4)
      .map(p => ({
        id: p.id,
        name: p.name,
        img: p.img || (p.images ? p.images[0] : ""),
        link: `/products/${p.id}`
      }));
  }, [id, allProducts]);

  // --- LOGIQUE : EXPLORE COLLECTIONS ---
  const collectionItems = useMemo(() => {
    return FEATURED_BIKES.map(bike => ({
      id: bike.id,
      name: bike.name,
      img: bike.img,
      link: `/products/${bike.id}`
    }));
  }, []);

  return (
    <main className="min-h-screen bg-black">
      {/* 1. HERO DYNAMIQUE RÉUTILISABLE */}
      {/* On utilise l'image du produit actuel mais on garde ton slogan par défaut */}
      <CollectionHero 
        title={enrichedProduct.name} 
        imageSrc={enrichedProduct.images[0]} 
        subtitle="Great quality with affordable prices, You get what you pay for"
      />

      <div className="pt-10">
        {/* 2. SECTION DÉTAIL PRODUIT */}
        <ProductDetailView 
          product={enrichedProduct} 
          mode="page"
          relatedProducts={allProducts.filter(p => p.id !== product.id).slice(0, 4)}
        />
      </div>

      {/* 3. SECTION : YOU MAY ALSO LIKE */}
      {youMayAlsoLike.length > 0 && (
        <div className="border-t border-zinc-900 mt-20">
          <CollectionTypeGrid 
            title="You May Also Like" 
            items={youMayAlsoLike} 
            limit={false} 
          />
        </div>
      )}

      {/* 4. SECTION : EXPLORE COLLECTIONS */}
      <div className="border-t border-zinc-900">
        <CollectionTypeGrid 
          title="Explore Collections" 
          items={collectionItems} 
          limit={true} 
          viewAllLink="/products"
        />
      </div>

      {/* 5. SECTION : RECENTLY VIEWED */}
      {recentlyViewed.length > 0 && (
        <div className="border-t border-zinc-900 pb-20">
          <CollectionTypeGrid 
            title="Recently Viewed" 
            items={recentlyViewed.map(p => ({
              id: p.id,
              name: p.name,
              img: p.img || p.images[0],
              link: `/products/${p.id}`
            }))} 
            limit={false}
          />
        </div>
      )}
    </main>
  );
}