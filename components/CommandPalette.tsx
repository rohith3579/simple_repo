"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, CornerDownLeft } from "lucide-react";
import { CALCULATORS, DOMAIN_META } from "@/lib/calculators";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  function close() {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }

  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CALCULATORS.slice(0, 8);
    return CALCULATORS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.includes(q))
    ).slice(0, 8);
  }, [query]);

  function goTo(index: number) {
    const item = results[index];
    if (!item) return;
    router.push(`/${item.domain}/${item.slug}`);
    close();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex w-full max-w-sm items-center gap-2 rounded-xl border border-card-border bg-card/60 px-3.5 py-2 text-sm text-muted transition hover:border-accent/40 sm:w-64"
      >
        <Search size={15} />
        <span className="flex-1 text-left">Search calculators…</span>
        <kbd className="rounded border border-card-border px-1.5 py-0.5 text-xs">⌘K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-[10vh] backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-card-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-card-border px-4 py-3">
              <Search size={16} className="text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.min(i + 1, results.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    goTo(activeIndex);
                  }
                }}
                placeholder="Type a calculator name…"
                className="w-full bg-transparent text-base outline-none"
              />
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 && (
                <div className="px-3 py-8 text-center text-sm text-muted">No calculators found</div>
              )}
              {results.map((item, index) => (
                <button
                  key={`${item.domain}-${item.slug}`}
                  onClick={() => goTo(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                    index === activeIndex ? "bg-accent/10" : ""
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium">{item.title}</div>
                    <div className="text-xs text-muted">
                      {DOMAIN_META[item.domain].label} · {item.description}
                    </div>
                  </div>
                  {index === activeIndex && <CornerDownLeft size={14} className="text-muted" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
