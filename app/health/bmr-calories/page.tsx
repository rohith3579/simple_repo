"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { Select } from "@/components/ui/Select";
import { ResultStat } from "@/components/ui/ResultStat";
import { bmrAndTdee, ACTIVITY_LABELS, ActivityLevel, Gender } from "@/lib/calc/health";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("health", "bmr-calories")!;

export default function BmrCaloriesPage() {
  const [gender, setGender] = useState<Gender>("male");
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");
  const [age, setAge] = useState("28");
  const [activity, setActivity] = useState<ActivityLevel>("moderate");

  const result = useMemo(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    if (!(w > 0) || !(h > 0) || !(a > 0)) return null;
    return bmrAndTdee(gender, w, h, a, activity);
  }, [gender, weight, height, age, activity]);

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
            <Field label="Weight">
              <NumberInput value={weight} onValueChange={setWeight} suffix="kg" min={0} />
            </Field>
            <Field label="Height">
              <NumberInput value={height} onValueChange={setHeight} suffix="cm" min={0} />
            </Field>
          </div>
          <Field label="Age">
            <NumberInput value={age} onValueChange={setAge} suffix="years" min={0} />
          </Field>
          <Field label="Activity level">
            <Select value={activity} onChange={(e) => setActivity(e.target.value as ActivityLevel)}>
              {Object.entries(ACTIVITY_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultStat
              label="Daily calories (TDEE)"
              value={Math.round(result.tdee).toLocaleString()}
              suffix="kcal"
              emphasis
            />
            <ResultStat
              label="Base metabolic rate (BMR)"
              value={Math.round(result.bmr).toLocaleString()}
              suffix="kcal"
            />
          </div>
        ) : (
          <p className="text-sm text-muted">Enter valid values to estimate calorie needs.</p>
        )
      }
    />
  );
}
