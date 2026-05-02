import { create } from "zustand";
import * as api from "@/lib/api";
import type { Company, Country, Post } from "@/lib/types";

export type DataLoadStatus = "idle" | "loading" | "ready" | "error";

export type EmissionFilters = {
  countryCode: string | "all";
  companyId: string | "all";
};

type EmissionState = {
  countries: Country[];
  companies: Company[];
  posts: Post[];
  dataStatus: DataLoadStatus;
  dataError: string | null;
  filters: EmissionFilters;
  setFilters: (patch: Partial<EmissionFilters>) => void;
  loadReferenceData: () => Promise<void>;
  clearDataError: () => void;
};

export const useEmissionStore = create<EmissionState>((set, get) => ({
  countries: [],
  companies: [],
  posts: [],
  dataStatus: "idle",
  dataError: null,
  filters: { countryCode: "all", companyId: "all" },

  setFilters: (patch) =>
    set((s) => ({ filters: { ...s.filters, ...patch } })),

  clearDataError: () => set({ dataError: null }),

  loadReferenceData: async () => {
    if (get().dataStatus === "loading") return;
    set({ dataStatus: "loading", dataError: null });
    try {
      const [countries, companies, posts] = await Promise.all([
        api.fetchCountries(),
        api.fetchCompanies(),
        api.fetchPosts(),
      ]);
      set({
        countries,
        companies,
        posts,
        dataStatus: "ready",
        dataError: null,
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : "Failed to load data";
      set({ dataStatus: "error", dataError: message });
    }
  },
}));
