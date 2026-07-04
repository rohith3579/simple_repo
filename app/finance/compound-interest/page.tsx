"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { Select } from "@/components/ui/Select";
import { ResultStat } from "@/components/ui/ResultStat";
import { compoundInterest } from "@/lib/calc/finance";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("finance", "compound-interest")!;

const FREQUENCIES = [
  { value: "1", label: "Annually" },
  { value: "2", label: "Semi-annually" },
  { value: "4", label: "Quarterly" },
  { value: "12", label: "Monthly" },
  { value: "365", label: "Daily" },
];

export default function CompoundInterestPage() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("10");
  const [frequency, setFrequency] = useState("12");

  const result = useMemo(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const y = parseFloat(years);
    const n = parseFloat(frequency);
    if (!(p > 0) || !(r >= 0) || !(y > 0) || !(n > 0)) return null;
    return compoundInterest(p, r, y, n);
  }, [principal, rate, years, frequency]);

  return (
    <CalculatorShell
      domain="finance"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Principal amount">
            <NumberInput value={principal} onValueChange={setPrincipal} min={0} />
          </Field>
          <Field label="Annual interest rate">
            <NumberInput value={rate} onValueChange={setRate} suffix="%" min={0} step={0.1} />
          </Field>
          <Field label="Time period">
            <NumberInput value={years} onValueChange={setYears} suffix="years" min={0} />
          </Field>
          <Field label="Compounding frequency">
            <Select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
              {FREQUENCIES.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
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
              label="Maturity amount"
              value={result.maturity.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              emphasis
            />
            <ResultStat
              label="Interest earned"
              value={result.interestEarned.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            />
          </div>
        ) : (
          <p className="text-sm text-muted">Enter valid values to see compound growth.</p>
        )
      }
    />
  );
}
