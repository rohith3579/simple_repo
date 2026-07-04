"use client";

import { useEffect, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { ResultStat } from "@/components/ui/ResultStat";
import { countdownParts } from "@/lib/calc/datetime";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("datetime", "countdown")!;

function defaultTarget() {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toISOString().slice(0, 16);
}

export default function CountdownPage() {
  const [target, setTarget] = useState(defaultTarget());
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const targetDate = target ? new Date(target) : null;
  const valid = targetDate && !Number.isNaN(targetDate.getTime());
  const parts = valid ? countdownParts(targetDate, now) : null;

  return (
    <CalculatorShell
      domain="datetime"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Target date & time">
            <input
              type="datetime-local"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full rounded-xl border border-card-border bg-background/60 px-3.5 py-2.5 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </Field>
          <p className="text-xs text-muted">Updates live, every second.</p>
        </div>
      }
      results={
        parts ? (
          <div className="space-y-4">
            {parts.isPast && (
              <div className="rounded-xl border border-card-border bg-background/40 p-3 text-sm text-muted">
                This moment has already passed — showing elapsed time.
              </div>
            )}
            <div className="grid grid-cols-4 gap-2 text-center">
              <ResultStat label="Days" value={parts.days} emphasis />
              <ResultStat label="Hours" value={parts.hours} emphasis />
              <ResultStat label="Min" value={parts.minutes} emphasis />
              <ResultStat label="Sec" value={parts.seconds} emphasis />
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">Choose a valid target date &amp; time.</p>
        )
      }
    />
  );
}
