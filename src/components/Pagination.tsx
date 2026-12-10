"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
  alwaysShow?: boolean;
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  itemLabel = "items",
  alwaysShow = false,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  if (totalItems === 0 || (!alwaysShow && totalPages <= 1)) return null;

  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(safePage * pageSize, totalItems);

  // Build compact page list with ellipses if many pages
  const pages: (number | "ellipsis")[] = [];
  for (let p = 1; p <= totalPages; p++) {
    if (
      p === 1 ||
      p === totalPages ||
      (p >= safePage - 1 && p <= safePage + 1)
    ) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== "ellipsis") {
      pages.push("ellipsis");
    }
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
      <p className="text-xs font-mono text-[#5c6d82]">
        Showing <span className="font-bold text-[#0b1d33]">{startIdx}–{endIdx}</span>{" "}
        of <span className="font-bold text-[#0b1d33]">{totalItems}</span>{" "}
        {itemLabel}
      </p>

      <div className="inline-flex items-center gap-1.5 bg-white p-1.5 rounded-full border border-[#e5e1d5] shadow-xs">
        <button
          type="button"
          onClick={() => onPageChange(safePage - 1)}
          disabled={safePage <= 1}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[#0b1d33] hover:bg-[#f6f4ee] disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {pages.map((entry, idx) =>
          entry === "ellipsis" ? (
            <span
              key={`ellipsis-${idx}`}
              className="px-2 text-xs text-[#8795a6]"
            >
              …
            </span>
          ) : (
            <button
              key={entry}
              type="button"
              onClick={() => onPageChange(entry)}
              className={`min-w-8 h-8 px-2.5 rounded-full text-xs font-bold transition-all ${
                entry === safePage
                  ? "bg-[#0b1d33] text-[#e7ca84] shadow-xs"
                  : "text-[#4b5d73] hover:bg-[#f6f4ee] hover:text-[#0b1d33]"
              }`}
              aria-current={entry === safePage ? "page" : undefined}
            >
              {entry}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(safePage + 1)}
          disabled={safePage >= totalPages}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[#0b1d33] hover:bg-[#f6f4ee] disabled:opacity-35 disabled:hover:bg-transparent transition-colors"
          aria-label="Next page"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
