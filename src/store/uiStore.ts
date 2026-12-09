import { create } from "zustand";

/**
 * Guia §40.1 — Zustand para estado global de UI, não para todos os dados de
 * servidor. Angular equivalente: um service com Signals/BehaviorSubject ou
 * uma store como NgRx.
 */
type UIState = {
  darkMode: boolean;
  aiDarkMode: boolean;
  toggleAiTheme: () => void;
  severity: "todas" | "alta";
  setSeverity: (severity: UIState["severity"]) => void;
  menuOpen: boolean;
  toggleMenu: () => void;
  toggleDarkMode: () => void;
};

export const useUIStore = create<UIState>((set) => ({
  darkMode: false,
  aiDarkMode: true,
  toggleAiTheme: () => set(state => ({ aiDarkMode: !state.aiDarkMode })),
  severity: "todas",
  setSeverity: severity => set({ severity }),
  menuOpen: false,
  toggleMenu: () => set(state => ({ menuOpen: !state.menuOpen })),
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
}));
