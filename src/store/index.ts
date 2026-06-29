import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistStore {
  items: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      add: (id) =>
        set((state) => ({
          items: state.items.includes(id) ? state.items : [...state.items, id],
        })),
      remove: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item !== id),
        })),
      toggle: (id) => {
        const { items, add, remove } = get();
        if (items.includes(id)) remove(id);
        else add(id);
      },
      has: (id) => get().items.includes(id),
    }),
    { name: "silks-wishlist" }
  )
);

interface RecentlyViewedStore {
  items: string[];
  add: (id: string) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
  persist(
    (set) => ({
      items: [],
      add: (id) =>
        set((state) => ({
          items: [id, ...state.items.filter((item) => item !== id)].slice(0, 12),
        })),
    }),
    { name: "silks-recently-viewed" }
  )
);
