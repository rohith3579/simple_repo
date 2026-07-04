"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { ResultStat } from "@/components/ui/ResultStat";
import { calculateAge } from "@/lib/calc/datetime";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("datetime", "age-calculator")!;

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export default function AgeCalculatorPage() {
  const [birthDate, setBirthDate] = useState("2000-01-01");
  const [asOf, setAsOf] = useState(todayStr());

  const result = useMemo(() => {
    if (!birthDate || !asOf) return null;
    const from = new Date(birthDate);
    const to = new Date(asOf);
    if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return null;
    if (from.getTime() > to.getTime()) return null;
    return calculateAge(from, to);
  }, [birthDate, asOf]);

  return (
    <CalculatorShell
      domain="datetime"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Date of birth">
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full rounded-xl border border-card-border bg-background/60 px-3.5 py-2.5 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </Field>
          <Field label="As of date">
            <input
              type="date"
              value={asOf}
              onChange={(e) => setAsOf(e.target.value)}
              className="w-full rounded-xl border border-card-border bg-background/60 px-3.5 py-2.5 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </Field>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultStat
              label="Age"
              value={`${result.years}y ${result.months}m ${result.days}d`}
              emphasis
            />
            <div className="grid grid-cols-2 gap-4">
              <ResultStat label="Total days lived" value={result.totalDays.toLocaleString()} />
              <ResultStat label="Days to next birthday" value={result.daysToNextBirthday} />
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">Birth date must be a valid date not after &ldquo;as of&rdquo;.</p>
        )
      }
    />
  );
}
