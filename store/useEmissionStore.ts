import { create } from "zustand";
import * as api from "@/lib/api";
import type { Company, Country, Post } from "@/lib/types";

export type DataLoadStatus = "idle" | "loading" | "ready" | "error";

export type EmissionFilters = {
  countryCode: string | "all";
  companyId: string | "all";
};

export type SaveStatus = "idle" | "saving" | "success" | "error";

type EmissionState = {
  // ── reference data ──────────────────────────────────
  countries: Country[];
  companies: Company[];
  posts: Post[];
  dataStatus: DataLoadStatus;
  dataError: string | null;

  // ── UI filters ──────────────────────────────────────
  filters: EmissionFilters;
  setFilters: (patch: Partial<EmissionFilters>) => void;

  // ── posts write ─────────────────────────────────────
  saveStatus: SaveStatus;
  saveError: string | null;
  clearSaveError: () => void;

  // ── actions ─────────────────────────────────────────
  loadReferenceData: () => Promise<void>;
  clearDataError: () => void;
  /**
   * Upsert a post with optimistic update.
   * Rolls back to the previous posts list on API failure.
   */
  savePost: (draft: Omit<Post, "id"> & { id?: string }) => Promise<void>;
};

export const useEmissionStore = create<EmissionState>((set, get) => ({
  countries: [],
  companies: [],
  posts: [],
  dataStatus: "idle",
  dataError: null,
  saveStatus: "idle",
  saveError: null,

  filters: { countryCode: "all", companyId: "all" },

  setFilters: (patch) =>
    set((s) => ({ filters: { ...s.filters, ...patch } })),

  clearDataError: () => set({ dataError: null }),
  clearSaveError: () => set({ saveError: null, saveStatus: "idle" }),

  loadReferenceData: async () => {
    if (get().dataStatus === "loading") return;
    set({ dataStatus: "loading", dataError: null });
    try {
      const [countries, companies, posts] = await Promise.all([
        api.fetchCountries(),
        api.fetchCompanies(),
        api.fetchPosts(),
      ]);
      set({ countries, companies, posts, dataStatus: "ready", dataError: null });
    } catch (e) {
      const message = e instanceof Error ? e.message : "Failed to load data";
      set({ dataStatus: "error", dataError: message });
    }
  },

  savePost: async (draft) => {
    const previousPosts = get().posts;

    // ── optimistic update ──────────────────────────────
    const isNew = !draft.id;
    const optimisticId = draft.id ?? `optimistic-${Date.now()}`;
    const optimistic: Post = { ...draft, id: optimisticId };

    if (isNew) {
      set((s) => ({
        posts: [...s.posts, optimistic],
        saveStatus: "saving",
        saveError: null,
      }));
    } else {
      set((s) => ({
        posts: s.posts.map((p) => (p.id === optimisticId ? optimistic : p)),
        saveStatus: "saving",
        saveError: null,
      }));
    }

    // ── network call ───────────────────────────────────
    try {
      const saved = await api.createOrUpdatePost(draft);
      // replace the optimistic entry with the server-confirmed version
      set((s) => ({
        posts: s.posts.map((p) => (p.id === optimisticId ? saved : p)),
        saveStatus: "success",
        saveError: null,
      }));
    } catch (e) {
      // ── rollback ────────────────────────────────────
      const message = e instanceof Error ? e.message : "Save failed";
      set({ posts: previousPosts, saveStatus: "error", saveError: message });
    }
  },
}));
