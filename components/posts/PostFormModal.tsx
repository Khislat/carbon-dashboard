"use client";

import { useState, useEffect, useRef } from "react";
import type { Post } from "@/lib/types";
import { useEmissionStore } from "@/store/useEmissionStore";
import { cn } from "@/lib/utils";

type Props = {
  companyId: string;
  companyName: string;
  post?: Post;
  onClose: () => void;
};

const inputClass = cn(
  "w-full rounded-lg border border-zinc-700 bg-zinc-800/80 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500",
  "outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
);

export function PostFormModal({ companyId, companyName, post, onClose }: Props) {
  const { savePost, saveStatus, saveError, clearSaveError } =
    useEmissionStore();

  const [title, setTitle] = useState(post?.title ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [dateTime, setDateTime] = useState(post?.dateTime ?? "");
  const prevStatus = useRef(saveStatus);

  // close automatically on success
  useEffect(() => {
    if (prevStatus.current === "saving" && saveStatus === "success") {
      onClose();
    }
    prevStatus.current = saveStatus;
  }, [saveStatus, onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    clearSaveError();
    void savePost({
      id: post?.id,
      title: title.trim(),
      content: content.trim(),
      dateTime: dateTime.trim(),
      resourceUid: companyId,
    });
  }

  const saving = saveStatus === "saving";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post ? "Edit post" : "Add post"}
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4"
    >
      <div className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-xl">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-zinc-500 mb-0.5">{companyName}</p>
            <h2 className="text-base font-semibold text-white">
              {post ? "Edit note" : "Add note"}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="mt-0.5 rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-zinc-400">
            Title
            <input
              type="text"
              required
              maxLength={120}
              className={inputClass}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Q2 sustainability update"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-zinc-400">
            Month (YYYY-MM)
            <input
              type="text"
              required
              pattern="^\d{4}-(0[1-9]|1[0-2])$"
              title="Format: YYYY-MM, e.g. 2024-03"
              className={inputClass}
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              placeholder="2024-03"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-zinc-400">
            Content
            <textarea
              required
              rows={4}
              className={cn(inputClass, "resize-none")}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What changed this month? Notable actions, targets, etc."
            />
          </label>

          {saveError && (
            <div role="alert" className="rounded-lg border border-red-900/60 bg-red-950/40 px-3 py-2 text-xs text-red-200">
              {saveError}{" "}
              <button
                type="button"
                className="ml-1 underline hover:text-white"
                onClick={clearSaveError}
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                saving
                  ? "cursor-not-allowed bg-zinc-700 text-zinc-400"
                  : "bg-emerald-600 text-white hover:bg-emerald-500"
              )}
            >
              {saving ? "Saving…" : "Save note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
