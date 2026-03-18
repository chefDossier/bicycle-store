// @/store/useCartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // Optionnel mais recommandé pour garder le panier au refresh

export interface CartItem {
  id: string | number;     // Format: "id-couleur" (ex: "101-Matte Black")
  productId: string | number; // L'ID brut du produit (ex: 101) pour les liens/recherches
  name: string;
  price: number;
  img: string;
  quantity: number;
  category: string;
  type: string;           // CRUCIAL: Pour le filtrage strict des suggestions dans la sidebar
  color?: string;
}

interface CartState {
  isOpen: boolean;
  items: CartItem[];
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (id: string | number) => void;
  updateQuantity: (id: string | number, delta: number) => void; // Plus propre pour +1/-1
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      isOpen: false,
      items: [],

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      addItem: (newItem) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === newItem.id);

          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === newItem.id
                  ? { ...i, quantity: i.quantity + newItem.quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, newItem] };
        }),

      // Nouvelle méthode pour gérer proprement le +1 / -1
      updateQuantity: (id, delta) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id 
                ? { ...item, quantity: Math.max(0, item.quantity + delta) } 
                : item
            )
            .filter((item) => item.quantity > 0), // Supprime auto si qté = 0
        })),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'sikk-cart-storage', // Nom de la clé dans le localStorage
    }
  )
);