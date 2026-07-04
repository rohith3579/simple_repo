"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { CALCULATORS, DOMAIN_META, Domain } from "@/lib/calculators";

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CALCULATORS;
    return CALCULATORS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.includes(q))
    );
  }, [query]);

  const domains = Object.keys(DOMAIN_META) as Domain[];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="text-center"
      >
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-card-border bg-card/60 px-3 py-1 text-xs text-muted">
          <Sparkles size={13} className="text-accent" />
          19 calculators · 4 domains · one place
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Every calculator you need,
          <br />
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            beautifully in one place
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Finance, health, math &amp; science, and date tools — fast, accurate, and free of clutter.
        </p>

        <div className="mx-auto mt-8 max-w-lg">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a calculator… e.g. BMI, EMI, quadratic"
            className="w-full rounded-2xl border border-card-border bg-card px-5 py-3.5 text-center text-base shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
        </div>
      </motion.div>

      <div className="mt-16 space-y-14">
        {domains.map((domain) => {
          const items = filtered.filter((c) => c.domain === domain);
          if (items.length === 0) return null;
          const meta = DOMAIN_META[domain];
          return (
            <section key={domain}>
              <div className="mb-5 flex items-baseline justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{meta.label}</h2>
                  <p className="text-sm text-muted">{meta.description}</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.slug}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}
                    >
                      <Link
                        href={`/${item.domain}/${item.slug}`}
                        className="group flex h-full flex-col rounded-2xl border border-card-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg"
                      >
                        <div
                          className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${meta.gradient} text-white`}
                        >
                          <Icon size={18} />
                        </div>
                        <div className="flex items-center gap-1.5 font-medium">
                          {item.title}
                          <ArrowRight
                            size={14}
                            className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </div>
                        <p className="mt-1 text-sm text-muted">{item.description}</p>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {filtered.length === 0 && (
          <div className="py-20 text-center text-muted">
            No calculators match &ldquo;{query}&rdquo;. Try a different search.
          </div>
        )}
      </div>
    </div>
  );
}
