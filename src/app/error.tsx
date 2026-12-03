"use client";

import React from "react";

export default function GlobalPageError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-dvh w-full flex flex-col items-center justify-center bg-[#FAF6F0] text-[#4F2D1C] p-6 text-center">
      <div className="max-w-sm w-full bg-white rounded-3xl p-6 shadow-md border border-[#4F2D1C]/10 space-y-4">
        <h2 className="font-serif text-xl font-bold">Page couldn&apos;t load</h2>
        <p className="text-xs text-[#4F2D1C]/70">
          Something interrupted loading this page. Tap below to try again.
        </p>
        {error?.message && (
          <p className="text-[11px] font-mono bg-[#FAF6F0] text-red-700 p-2.5 rounded-xl break-words text-left">
            {error.message}
          </p>
        )}
        <div className="flex gap-2 justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-full bg-[#4F2D1C] text-white text-xs font-bold cursor-pointer"
          >
            Try Again
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-full bg-[#FAF6F0] text-[#4F2D1C] border border-[#4F2D1C]/20 text-xs font-bold cursor-pointer"
          >
            Reload
          </button>
        </div>
      </div>
    </div>
  );
}
