"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { Domain, DOMAIN_META } from "@/lib/calculators";

export function CalculatorShell({
  domain,
  title,
  description,
  inputs,
  results,
}: {
  domain: Domain;
  title: string;
  description: string;
  inputs: ReactNode;
  results: ReactNode;
}) {
  const meta = DOMAIN_META[domain];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-foreground"
      >
        <ArrowLeft size={15} />
        Back to all calculators
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div
          className={`mb-1 inline-block rounded-full bg-gradient-to-r ${meta.gradient} bg-clip-text text-xs font-semibold uppercase tracking-wide text-transparent`}
        >
          {meta.label}
        </div>
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        <p className="mt-1.5 max-w-2xl text-muted">{description}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-card-border bg-card p-5 sm:p-6">{inputs}</div>
          <div className="rounded-2xl border border-card-border bg-card p-5 sm:p-6">{results}</div>
        </div>
      </motion.div>
    </div>
  );
}
