"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { ResultStat } from "@/components/ui/ResultStat";
import { bmi } from "@/lib/calc/health";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("health", "bmi")!;

export default function BmiPage() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");

  const result = useMemo(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!(w > 0) || !(h > 0)) return null;
    return bmi(w, h);
  }, [weight, height]);

  return (
    <CalculatorShell
      domain="health"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Weight">
            <NumberInput value={weight} onValueChange={setWeight} suffix="kg" min={0} />
          </Field>
          <Field label="Height">
            <NumberInput value={height} onValueChange={setHeight} suffix="cm" min={0} />
          </Field>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultStat label="BMI" value={result.value.toFixed(1)} emphasis />
            <ResultStat label="Category" value={result.category} />
          </div>
        ) : (
          <p className="text-sm text-muted">Enter valid weight and height.</p>
        )
      }
    />
  );
}
