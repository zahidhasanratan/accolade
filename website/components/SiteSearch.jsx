"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Search, X } from "lucide-react";
import { fetchSiteSearch } from "@/lib/search";

const TYPE_STYLES = {
  page: "bg-slate-100 text-slate-700",
  about: "bg-violet-100 text-violet-800",
  menu: "bg-sky-100 text-sky-800",
  service: "bg-emerald-100 text-emerald-800",
  project: "bg-amber-100 text-amber-900",
  testimonial: "bg-rose-100 text-rose-800",
  training: "bg-[#e8f5ec] text-[#2f9948]",
};

function typeBadgeClass(type) {
  return TYPE_STYLES[type] || "bg-slate-100 text-slate-700";
}

export default function SiteSearch({ open, onClose }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const reset = useCallback(() => {
    setQuery("");
    setResults([]);
    setActiveIndex(-1);
    setLoading(false);
  }, []);

  const handleClose = useCallback(() => {
    reset();
    onClose();
  }, [onClose, reset]);

  useEffect(() => {
    if (!open) return undefined;

    const id = requestAnimationFrame(() => inputRef.current?.focus());

    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handleClose]);

  useEffect(() => {
    const trimmed = query.trim();

    if (trimmed.length < 2) {
      setResults([]);
      setLoading(false);
      setActiveIndex(-1);

      return undefined;
    }

    setLoading(true);
    const timer = window.setTimeout(async () => {
      const data = await fetchSiteSearch(trimmed);
      setResults(data.results);
      setActiveIndex(data.results.length > 0 ? 0 : -1);
      setLoading(false);
    }, 280);

    return () => window.clearTimeout(timer);
  }, [query]);

  const navigateTo = (url) => {
    handleClose();

    if (/^https?:\/\//i.test(url)) {
      window.location.href = url;
      return;
    }

    router.push(url);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const target = results[activeIndex >= 0 ? activeIndex : 0];

    if (target?.url) {
      navigateTo(target.url);
    }
  };

  const handleKeyDown = (event) => {
    if (!results.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? results.length - 1 : index - 1));
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      navigateTo(results[activeIndex].url);
    }
  };

  if (!open) {
    return null;
  }

  const showPanel = query.trim().length >= 2;

  return (
    <div className="absolute right-2 top-1/2 z-30 -translate-y-1/2 sm:right-3 lg:right-0">
      <form
        onSubmit={handleSubmit}
        role="search"
        className="relative w-[min(380px,calc(100vw-2rem))]"
      >
        <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-1 shadow-lg shadow-slate-200/60">
          <div className="relative min-w-0 flex-1">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#2f9948]"
              aria-hidden
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search pages, services, training..."
              aria-label="Search site"
              aria-autocomplete="list"
              aria-controls="site-search-results"
              aria-expanded={showPanel}
              autoComplete="off"
              className="w-full min-w-0 rounded-full border-0 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 outline-none focus:bg-white focus:ring-2 focus:ring-[#2f9948]/20"
            />
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            aria-label="Close search"
          >
            <X size={18} strokeWidth={2.25} />
          </button>
        </div>

        {showPanel && (
          <div
            ref={panelRef}
            id="site-search-results"
            role="listbox"
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-300/40"
          >
          {loading ? (
            <div className="flex items-center gap-2 px-4 py-4 text-sm text-slate-500">
              <Loader2 size={16} className="animate-spin text-[#2f9948]" />
              Searching...
            </div>
          ) : results.length === 0 ? (
            <p className="px-4 py-4 text-sm text-slate-500">
              No results for &ldquo;{query.trim()}&rdquo;. Try services, training, ISO, or contact.
            </p>
          ) : (
            <ul className="max-h-[min(360px,50vh)] overflow-y-auto py-1">
              {results.map((item, index) => (
                <li key={`${item.url}-${item.title}-${index}`} role="option" aria-selected={index === activeIndex}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => navigateTo(item.url)}
                    className={`flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition ${
                      index === activeIndex ? "bg-[#f0faf3]" : "hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`mt-0.5 shrink-0 rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${typeBadgeClass(item.type)}`}
                    >
                      {item.typeLabel}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-800">{item.title}</span>
                      {item.subtitle ? (
                        <span className="mt-0.5 block truncate text-xs text-slate-500">{item.subtitle}</span>
                      ) : null}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {!loading && results.length > 0 && (
            <p className="border-t border-slate-100 px-4 py-2 text-[11px] text-slate-400">
              ↑↓ to navigate · Enter to open · Esc to close
            </p>
          )}
          </div>
        )}
      </form>
    </div>
  );
}
