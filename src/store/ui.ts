import { create } from 'zustand';

interface UIState {
  mobileMenuOpen: boolean;
  searchOpen: boolean;
  loading: boolean;
  toggleMobileMenu: () => void;
  toggleSearch: () => void;
  setLoading: (loading: boolean) => void;
  closeMobileMenu: () => void;
  closeSearch: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  mobileMenuOpen: false,
  searchOpen: false,
  loading: false,
  
  toggleMobileMenu: () => {
    set(state => ({ 
      mobileMenuOpen: !state.mobileMenuOpen,
      searchOpen: false // Cerrar búsqueda si está abierta
    }));
  },
  
  toggleSearch: () => {
    set(state => ({ 
      searchOpen: !state.searchOpen,
      mobileMenuOpen: false // Cerrar menú si está abierto
    }));
  },
  
  setLoading: (loading) => {
    set({ loading });
  },
  
  closeMobileMenu: () => {
    set({ mobileMenuOpen: false });
  },
  
  closeSearch: () => {
    set({ searchOpen: false });
  },
}));
