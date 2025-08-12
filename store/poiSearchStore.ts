import { create } from "zustand";

interface SearchState {
  searchQuery?: string;
  sort: [string, string];
  numberOfPages: number;
  currentPage: number;
  pageSize: number;
  advancedOpen: boolean;
  setQuery: (searchQuery: string) => void;
  setSort: (sort: [string, string]) => void;
  setCurrentPage: (page: number) => void;
  setNumberOfPages: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  setAdvancedOpen: (advancedOpen: boolean) => void;
}

export const poiSearchStore = create<SearchState>((set) => ({
  searchQuery: "",
  sort: ["id", "asc"],
  numberOfPages: 0,
  currentPage: 1,
  pageSize: 5,
  advancedOpen: false,
  setQuery: (searchQuery) => set({ searchQuery }),
  setSort: (sort) => set({ sort }),
  setCurrentPage: (page) => set({ currentPage: page }),
  setNumberOfPages: (page) => set({ numberOfPages: page }),
  setPageSize: (pageSize) => set({ pageSize }),
  setAdvancedOpen: (advancedOpen) => set({ advancedOpen }),
}));
