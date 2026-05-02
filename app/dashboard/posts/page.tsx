"use client";

import { useEffect, useState, useCallback } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { PostFormModal } from "@/components/posts/PostFormModal";
import { useEmissionStore } from "@/store/useEmissionStore";
import type { Post } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function PostsPage() {
  const {
    posts,
    companies,
    dataStatus,
    dataError,
    saveStatus,
    clearDataError,
    clearSaveError,
    loadReferenceData,
  } = useEmissionStore();

  const [modalState, setModalState] = useState<
    | { kind: "closed" }
    | { kind: "new"; companyId: string }
    | { kind: "edit"; post: Post }
  >({ kind: "closed" });

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    void loadReferenceData();
  }, [loadReferenceData]);

  // show success toast after save resolves
  useEffect(() => {
    if (saveStatus === "success") {
      setToastMsg("Note saved successfully.");
      const t = setTimeout(() => setToastMsg(null), 3000);
      return () => clearTimeout(t);
    }
    if (saveStatus === "error") {
      setToastMsg(null);
    }
  }, [saveStatus]);

  const closeModal = useCallback(() => {
    clearSaveError();
    setModalState({ kind: "closed" });
  }, [clearSaveError]);

  const companyName = (id: string) =>
    companies.find((c) => c.id === id)?.name ?? id;

  return (
    <DashboardShell
      title="Notes"
      subtitle="Monthly commentary linked to companies"
    >
      {/* ── loading / error ───────────────────────────── */}
      {dataStatus === "loading" && (
        <p className="text-sm text-zinc-400" role="status">
          Loading notes…
        </p>
      )}
      {dataStatus === "error" && (
        <div
          className="rounded-lg border border-red-900/60 bg-red-950/40 px-4 py-3 text-sm text-red-100"
          role="alert"
        >
          <p className="font-medium">Could not load data</p>
          <p className="mt-1 text-red-200/90">{dataError}</p>
          <button
            type="button"
            onClick={() => { clearDataError(); void loadReferenceData(); }}
            className="mt-3 rounded-md bg-red-900/80 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-800"
          >
            Retry
          </button>
        </div>
      )}

      {/* ── success toast ─────────────────────────────── */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-800/60 bg-emerald-950/90 px-4 py-3 text-sm text-emerald-200 shadow-lg backdrop-blur-sm"
        >
          {toastMsg}
        </div>
      )}

      {dataStatus === "ready" && (
        <>
          {/* ── header + new post button ─────────────── */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="text-sm text-zinc-500">
              {posts.length} note{posts.length !== 1 ? "s" : ""}
            </p>
            <div className="flex items-center gap-2">
              <select
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-600"
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) {
                    setModalState({ kind: "new", companyId: e.target.value });
                    e.target.value = "";
                  }
                }}
              >
                <option value="" disabled>
                  + Add note for…
                </option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ── posts list ───────────────────────────── */}
          {posts.length === 0 ? (
            <p className="text-sm text-zinc-500">No notes yet. Add one above.</p>
          ) : (
            <ul className="space-y-3">
              {posts.map((p) => {
                const isOptimistic = p.id.startsWith("optimistic-");
                return (
                  <li
                    key={p.id}
                    className={cn(
                      "group rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition-opacity",
                      isOptimistic && "opacity-60"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-zinc-100">
                            {p.title}
                          </span>
                          <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-400">
                            {p.dateTime}
                          </span>
                          <span className="rounded-full border border-zinc-700/60 bg-zinc-900/60 px-2 py-0.5 text-[11px] text-zinc-400">
                            {companyName(p.resourceUid)}
                          </span>
                          {isOptimistic && (
                            <span className="rounded-full bg-amber-900/40 px-2 py-0.5 text-[11px] text-amber-300">
                              saving…
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                          {p.content}
                        </p>
                      </div>
                      {!isOptimistic && (
                        <button
                          type="button"
                          aria-label={`Edit note: ${p.title}`}
                          onClick={() => setModalState({ kind: "edit", post: p })}
                          className="shrink-0 rounded-lg p-1.5 text-zinc-500 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-zinc-800 hover:text-zinc-200 focus-visible:opacity-100"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}

      {/* ── modal ────────────────────────────────────── */}
      {modalState.kind !== "closed" && (
        <PostFormModal
          companyId={
            modalState.kind === "edit"
              ? modalState.post.resourceUid
              : modalState.companyId
          }
          companyName={companyName(
            modalState.kind === "edit"
              ? modalState.post.resourceUid
              : modalState.companyId
          )}
          post={modalState.kind === "edit" ? modalState.post : undefined}
          onClose={closeModal}
        />
      )}
    </DashboardShell>
  );
}
