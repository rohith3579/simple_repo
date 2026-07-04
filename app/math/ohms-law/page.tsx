"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { ResultStat } from "@/components/ui/ResultStat";
import { solveOhmsLaw, OhmField } from "@/lib/calc/math";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("math", "ohms-law")!;

const FIELDS: { id: OhmField; label: string; suffix: string }[] = [
  { id: "voltage", label: "Voltage (V)", suffix: "V" },
  { id: "current", label: "Current (I)", suffix: "A" },
  { id: "resistance", label: "Resistance (R)", suffix: "Ω" },
  { id: "power", label: "Power (P)", suffix: "W" },
];

export default function OhmsLawPage() {
  const [values, setValues] = useState<Record<OhmField, string>>({
    voltage: "12",
    current: "2",
    resistance: "",
    power: "",
  });

  const known = useMemo(() => {
    const entries: Partial<Record<OhmField, number>> = {};
    for (const f of FIELDS) {
      const v = parseFloat(values[f.id]);
      if (values[f.id].trim() !== "" && Number.isFinite(v)) entries[f.id] = v;
    }
    return entries;
  }, [values]);

  const filledCount = Object.keys(known).length;
  const result = filledCount === 2 ? solveOhmsLaw(known) : null;

  return (
    <CalculatorShell
      domain="math"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <p className="text-sm text-muted">
            Fill in exactly <span className="font-medium text-foreground">any two</span> values —
            the rest are solved automatically.
          </p>
          {FIELDS.map((f) => (
            <Field key={f.id} label={f.label}>
              <NumberInput
                value={values[f.id]}
                onValueChange={(v) => setValues((prev) => ({ ...prev, [f.id]: v }))}
                suffix={f.suffix}
              />
            </Field>
          ))}
        </div>
      }
      results={
        filledCount < 2 ? (
          <p className="text-sm text-muted">Enter two known values to solve the circuit.</p>
        ) : filledCount > 2 ? (
          <p className="text-sm text-muted">
            Clear a field — only two values should be filled at a time.
          </p>
        ) : result ? (
          <div className="grid grid-cols-2 gap-4">
            {FIELDS.map((f) => (
              <ResultStat
                key={f.id}
                label={f.label}
                value={result[f.id].toLocaleString(undefined, { maximumFractionDigits: 4 })}
                suffix={f.suffix}
                emphasis={!(f.id in known)}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">Could not solve — check your inputs.</p>
        )
      }
    />
  );
}
