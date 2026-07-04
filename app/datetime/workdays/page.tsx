"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { ResultStat } from "@/components/ui/ResultStat";
import { workdaysBetween } from "@/lib/calc/datetime";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("datetime", "workdays")!;

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export default function WorkdaysPage() {
  const [start, setStart] = useState(todayStr());
  const [end, setEnd] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  });

  const result = useMemo(() => {
    if (!start || !end) return null;
    const a = new Date(start);
    const b = new Date(end);
    if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return null;
    return workdaysBetween(a, b);
  }, [start, end]);

  return (
    <CalculatorShell
      domain="datetime"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Start date">
            <input
              type="date"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              className="w-full rounded-xl border border-card-border bg-background/60 px-3.5 py-2.5 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </Field>
          <Field label="End date">
            <input
              type="date"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              className="w-full rounded-xl border border-card-border bg-background/60 px-3.5 py-2.5 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </Field>
          <p className="text-xs text-muted">Counts Monday–Friday, inclusive of both dates. Public holidays are not excluded.</p>
        </div>
      }
      results={
        result ? (
          <ResultStat label="Business days" value={result.workdays} emphasis />
        ) : (
          <p className="text-sm text-muted">Enter two valid dates.</p>
        )
      }
    />
  );
}
