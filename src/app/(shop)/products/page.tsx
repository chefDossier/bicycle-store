"use client";

import { useMemo } from "react";
import { PRODUCTS, FEATURED_BIKES } from "@/data";
import CollectionTypeGrid, { CollectionTypeItem } from "@/components/ui/CollectionTypesGrid";

export default function CatalogPage() {
  
  const dynamicCatalog = useMemo(() => {
    // 1. On fusionne tout le stock
    const allItems = [...PRODUCTS, ...FEATURED_BIKES];

    // 2. On crée une map pour stocker une occurrence unique par type
    // On utilise un objet pour grouper : { "Type Name": { item } }
    const categoryMap: Record<string, CollectionTypeItem> = {};

    allItems.forEach((product) => {
      // On récupère le type (ou "Uncategorized" par défaut)
      const type = product.type || "Bicycles";

      // Si on n'a pas encore enregistré ce type, on crée l'entrée du catalogue
      if (!categoryMap[type]) {
        categoryMap[type] = {
          id: type.toLowerCase().replace(/\s+/g, "-"), // ID propre basé sur le nom
          name: type,
          // On prend la première image dispo du premier produit de cette catégorie qu'on croise
          img: product.img || (product.images && product.images[0]) || "/images/placeholder.jpg",
          // Le lien vers la collection filtrée
          link: `/collections/${type.toLowerCase().replace(/\s+/g, "-")}`
        };
      }
    });

    // 3. On transforme l'objet en tableau et on trie par nom pour le style
    return Object.values(categoryMap).sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  return (
    <main className="min-h-screen bg-black pt-20">
      {/* Le titre est généré dynamiquement. 
        Si tu as 15 catégories différentes dans tes data, 
        tu auras 15 belles cartes ici sans rien faire.
      */}
      <CollectionTypeGrid 
        title="Official Catalog" 
        items={dynamicCatalog} 
      />
    </main>
  );
}