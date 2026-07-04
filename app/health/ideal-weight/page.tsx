"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { Select } from "@/components/ui/Select";
import { ResultStat } from "@/components/ui/ResultStat";
import { idealWeight, Gender } from "@/lib/calc/health";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("health", "ideal-weight")!;

export default function IdealWeightPage() {
  const [gender, setGender] = useState<Gender>("male");
  const [height, setHeight] = useState("175");

  const result = useMemo(() => {
    const h = parseFloat(height);
    if (!(h > 0)) return null;
    return idealWeight(gender, h);
  }, [gender, height]);

  return (
    <CalculatorShell
      domain="health"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Gender">
            <Select value={gender} onChange={(e) => setGender(e.target.value as Gender)}>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </Select>
          </Field>
          <Field label="Height">
            <NumberInput value={height} onValueChange={setHeight} suffix="cm" min={0} />
          </Field>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultStat
              label="Ideal weight"
              value={result.idealKg.toFixed(1)}
              suffix="kg"
              emphasis
            />
            <ResultStat
              label="Healthy range"
              value={`${result.rangeLowKg.toFixed(1)} – ${result.rangeHighKg.toFixed(1)}`}
              suffix="kg"
            />
          </div>
        ) : (
          <p className="text-sm text-muted">Enter a valid height.</p>
        )
      }
    />
  );
}
