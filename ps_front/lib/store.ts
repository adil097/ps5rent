import { create } from 'zustand';
import { Address } from './types';

interface AppStore {
  address: Address | null;
  isAuthenticated: boolean;
  setAddress: (address: Address | null) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  address: null,
  isAuthenticated: false,
  setAddress: (address) => set({ address }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
}));

