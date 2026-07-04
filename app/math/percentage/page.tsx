"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { ResultStat } from "@/components/ui/ResultStat";
import { percentOf, whatPercent, percentChange } from "@/lib/calc/math";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("math", "percentage")!;

type Mode = "of" | "what-percent" | "change";

const MODES: { id: Mode; label: string }[] = [
  { id: "of", label: "X% of Y" },
  { id: "what-percent", label: "X is what % of Y" },
  { id: "change", label: "% change from X to Y" },
];

export default function PercentagePage() {
  const [mode, setMode] = useState<Mode>("of");
  const [x, setX] = useState("20");
  const [y, setY] = useState("150");

  const result = useMemo(() => {
    const xv = parseFloat(x);
    const yv = parseFloat(y);
    if (!Number.isFinite(xv) || !Number.isFinite(yv)) return null;
    if (mode === "of") return { label: `${xv}% of ${yv}`, value: percentOf(xv, yv), suffix: "" };
    if (mode === "what-percent")
      return { label: `${xv} as % of ${yv}`, value: whatPercent(xv, yv), suffix: "%" };
    return { label: `Change from ${xv} to ${yv}`, value: percentChange(xv, yv), suffix: "%" };
  }, [mode, x, y]);

  return (
    <CalculatorShell
      domain="math"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                  mode === m.id
                    ? "border-accent/40 bg-accent/10 text-accent"
                    : "border-card-border hover:border-accent/30"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label={mode === "change" ? "From (X)" : "X"}>
              <NumberInput value={x} onValueChange={setX} />
            </Field>
            <Field label={mode === "change" ? "To (Y)" : "Y"}>
              <NumberInput value={y} onValueChange={setY} />
            </Field>
          </div>
        </div>
      }
      results={
        result ? (
          <ResultStat
            label={result.label}
            value={result.value.toLocaleString(undefined, { maximumFractionDigits: 4 })}
            suffix={result.suffix}
            emphasis
          />
        ) : (
          <p className="text-sm text-muted">Enter valid numbers.</p>
        )
      }
    />
  );
}
