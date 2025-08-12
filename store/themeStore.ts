import { create } from "zustand";

interface ThemeState {
  themeMode: "light" | "dark";
  toggleTheme: () => void;
}

export const themeStore = create<ThemeState>((set) => ({
  themeMode: "light",
  toggleTheme: () =>
    set((state) => ({
      themeMode: state.themeMode === "light" ? "dark" : "light",
    })),
}));
