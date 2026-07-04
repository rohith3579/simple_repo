"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { ResultStat } from "@/components/ui/ResultStat";
import { waterIntake } from "@/lib/calc/health";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("health", "water-intake")!;

export default function WaterIntakePage() {
  const [weight, setWeight] = useState("70");
  const [activityMinutes, setActivityMinutes] = useState("30");

  const result = useMemo(() => {
    const w = parseFloat(weight);
    const a = parseFloat(activityMinutes);
    if (!(w > 0) || !(a >= 0)) return null;
    return waterIntake(w, a);
  }, [weight, activityMinutes]);

  return (
    <CalculatorShell
      domain="health"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Body weight">
            <NumberInput value={weight} onValueChange={setWeight} suffix="kg" min={0} />
          </Field>
          <Field label="Daily exercise" hint="Minutes of moderate-to-intense activity per day">
            <NumberInput
              value={activityMinutes}
              onValueChange={setActivityMinutes}
              suffix="min"
              min={0}
            />
          </Field>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultStat
              label="Recommended water intake"
              value={result.totalLiters.toFixed(2)}
              suffix="liters/day"
              emphasis
            />
            <p className="text-xs text-muted">
              A general estimate — needs vary with climate, health conditions & diet.
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted">Enter valid weight and activity values.</p>
        )
      }
    />
  );
}
