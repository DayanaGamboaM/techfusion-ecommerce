import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartState } from '@/types';
import { Product } from '@/types';

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product: Product, quantity: number) => {
        const items      = get().items;
        const existingIndex = items.findIndex(
          (i) => i.product.id === product.id
        );

        if (existingIndex >= 0) {
          // Si ya existe solo actualizamos la cantidad
          const updated = [...items];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          set({ items: updated });
        } else {
          set({ items: [...items, { product, quantity }] });
        }
      },

      removeItem: (productId: string) => {
        set({ items: get().items.filter((i) => i.product.id !== productId) });
      },

      updateQty: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        const updated = get().items.map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        );
        set({ items: updated });
      },

      clearCart: () => set({ items: [] }),

      totalItems: () => {
        return get().items.reduce((acc, i) => acc + i.quantity, 0);
      },

      totalPrice: () => {
        return get().items.reduce(
          (acc, i) => acc + i.product.price * i.quantity,
          0
        );
      },
    }),
    {
      name: 'techfusion-cart',
    }
  )
);