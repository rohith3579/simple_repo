"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { ResultStat } from "@/components/ui/ResultStat";
import { simpleInterest } from "@/lib/calc/finance";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("finance", "simple-interest")!;

export default function SimpleInterestPage() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("6");
  const [years, setYears] = useState("3");

  const result = useMemo(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const y = parseFloat(years);
    if (!(p > 0) || !(r >= 0) || !(y > 0)) return null;
    return simpleInterest(p, r, y);
  }, [principal, rate, years]);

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
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultStat
              label="Total amount"
              value={result.totalAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              emphasis
            />
            <ResultStat
              label="Interest earned"
              value={result.interest.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            />
          </div>
        ) : (
          <p className="text-sm text-muted">Enter valid values to calculate interest.</p>
        )
      }
    />
  );
}
