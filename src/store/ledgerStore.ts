import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { LedgerProduct } from '@/features/ledger/types';

function newId() {
  return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

function nowIso() {
  return new Date().toISOString();
}

type LedgerState = {
  products: LedgerProduct[];
  addProduct: (input: {
    name: string;
    brand: string;
    barcode: string | null;
    category: string | null;
  }) => string;
  updateProduct: (
    id: string,
    patch: Partial<Pick<LedgerProduct, 'name' | 'brand' | 'barcode' | 'category'>>,
  ) => void;
  removeProduct: (id: string) => void;
};

const storage = createJSONStorage(() => AsyncStorage);

export const useLedgerStore = create<LedgerState>()(
  persist(
    (set, get) => ({
      products: [],

      addProduct: (input) => {
        const id = newId();
        const t = nowIso();
        const row: LedgerProduct = {
          id,
          name: input.name.trim(),
          brand: input.brand.trim(),
          barcode: input.barcode?.trim() || null,
          category: input.category?.trim() || null,
          createdAt: t,
          updatedAt: t,
        };
        set({ products: [row, ...get().products] });
        return id;
      },

      updateProduct: (id, patch) => {
        set({
          products: get().products.map((p) => {
            if (p.id !== id) return p;
            return {
              ...p,
              ...(patch.name !== undefined && { name: patch.name.trim() }),
              ...(patch.brand !== undefined && { brand: patch.brand.trim() }),
              ...(patch.barcode !== undefined && { barcode: patch.barcode?.trim() || null }),
              ...(patch.category !== undefined && { category: patch.category?.trim() || null }),
              updatedAt: nowIso(),
            };
          }),
        });
      },

      removeProduct: (id) => {
        set({ products: get().products.filter((p) => p.id !== id) });
      },
    }),
    { name: 'skin-ledger-v1', storage },
  ),
);
