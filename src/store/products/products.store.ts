import { create } from "zustand";
import { fetchProductById, fetchProducts } from "./products.api";
import { Product } from "./products.types";

const USE_MOCK_DATA = false;

interface ProductsState {
  products: Product[];
  loading: boolean;
  error: string | null;
  loadProducts: () => Promise<void>;
  getProductById: (id: number) => Promise<Product>;
  setProducts: (products: Product[]) => void;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  loading: false,
  error: null,

  setProducts: (products: Product[]) => set({ products }),

  loadProducts: async () => {
    if (get().products.length) return;
    set({ loading: true, error: null });

    try {
      const products = await fetchProducts();
      set({ products, loading: false });
    } catch (error: any) {
      set({
        loading: false,
        error: error?.message || "Failed to load products",
      });
      throw error;
    }
  },

  getProductById: async (id: number) => {
    const cached = get().products.find((p) => p.id === id);
    if (cached) return cached;

    try {
      const product = await fetchProductById(id);
      if (!product) {
        throw new Error("Product not found");
      }
      set({ products: [...get().products, product] });
      return product;
    } catch (error: any) {
      set({
        error: error?.message || "Failed to load product details",
      });
      throw error;
    }
  },
}));
