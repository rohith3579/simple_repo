"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { Select } from "@/components/ui/Select";
import { ResultStat } from "@/components/ui/ResultStat";
import { bodyFatPercentage, Gender } from "@/lib/calc/health";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("health", "body-fat")!;

export default function BodyFatPage() {
  const [gender, setGender] = useState<Gender>("male");
  const [waist, setWaist] = useState("85");
  const [neck, setNeck] = useState("38");
  const [height, setHeight] = useState("175");
  const [hip, setHip] = useState("95");

  const result = useMemo(() => {
    const w = parseFloat(waist);
    const n = parseFloat(neck);
    const h = parseFloat(height);
    const hp = parseFloat(hip);
    if (!(w > 0) || !(n > 0) || !(h > 0)) return null;
    if (gender === "female" && !(hp > 0)) return null;
    if (gender === "male" && w <= n) return null;
    try {
      return bodyFatPercentage(gender, w, n, h, gender === "female" ? hp : undefined);
    } catch {
      return null;
    }
  }, [gender, waist, neck, height, hip]);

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
          <div className="grid grid-cols-2 gap-4">
            <Field label="Waist">
              <NumberInput value={waist} onValueChange={setWaist} suffix="cm" min={0} />
            </Field>
            <Field label="Neck">
              <NumberInput value={neck} onValueChange={setNeck} suffix="cm" min={0} />
            </Field>
          </div>
          <Field label="Height">
            <NumberInput value={height} onValueChange={setHeight} suffix="cm" min={0} />
          </Field>
          {gender === "female" && (
            <Field label="Hip">
              <NumberInput value={hip} onValueChange={setHip} suffix="cm" min={0} />
            </Field>
          )}
        </div>
      }
      results={
        result && Number.isFinite(result.value) ? (
          <div className="space-y-4">
            <ResultStat label="Body fat" value={result.value.toFixed(1)} suffix="%" emphasis />
            <p className="text-xs text-muted">
              Estimated using the US Navy circumference method. For reference only — not a medical
              measurement.
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted">
            Enter valid measurements (waist must be greater than neck for the male formula).
          </p>
        )
      }
    />
  );
}
