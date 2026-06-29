import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserProfile } from "@/types";

export interface SavedAddress {
  id: string;
  label: string;
  name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

interface UserStore {
  profile: UserProfile;
  addresses: SavedAddress[];
  updateProfile: (data: Partial<UserProfile>) => void;
  addAddress: (addr: Omit<SavedAddress, "id">) => void;
  updateAddress: (id: string, data: Partial<SavedAddress>) => void;
  removeAddress: (id: string) => void;
  logout: () => void;
}

const defaultProfile: UserProfile = {
  name: "",
  phone: "",
  email: "",
  photo: null,
  language: "en",
  notifications: true,
  dark_mode: true,
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      profile: defaultProfile,
      addresses: [],
      updateProfile: (data) => set((s) => ({ profile: { ...s.profile, ...data } })),
      addAddress: (addr) =>
        set((s) => ({
          addresses: [...s.addresses, { ...addr, id: `addr-${Date.now()}` }],
        })),
      updateAddress: (id, data) =>
        set((s) => ({
          addresses: s.addresses.map((a) => (a.id === id ? { ...a, ...data } : a)),
        })),
      removeAddress: (id) =>
        set((s) => ({ addresses: s.addresses.filter((a) => a.id !== id) })),
      logout: () => set({ profile: defaultProfile, addresses: [] }),
    }),
    { name: "devadharshan-user" }
  )
);
