"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { ResultStat } from "@/components/ui/ResultStat";
import { loanEmi } from "@/lib/calc/finance";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("finance", "loan-emi")!;

export default function LoanEmiPage() {
  const [principal, setPrincipal] = useState("2500000");
  const [rate, setRate] = useState("8.5");
  const [tenureYears, setTenureYears] = useState("20");

  const result = useMemo(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate);
    const years = parseFloat(tenureYears);
    if (!(p > 0) || !(r >= 0) || !(years > 0)) return null;
    return loanEmi(p, r, years * 12);
  }, [principal, rate, tenureYears]);

  return (
    <CalculatorShell
      domain="finance"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Loan amount" hint="Principal amount borrowed">
            <NumberInput value={principal} onValueChange={setPrincipal} suffix="₹/$" min={0} />
          </Field>
          <Field label="Annual interest rate">
            <NumberInput value={rate} onValueChange={setRate} suffix="%" min={0} step={0.05} />
          </Field>
          <Field label="Loan tenure">
            <NumberInput value={tenureYears} onValueChange={setTenureYears} suffix="years" min={0} />
          </Field>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultStat
              label="Monthly EMI"
              value={result.emi.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              emphasis
            />
            <div className="grid grid-cols-2 gap-4">
              <ResultStat
                label="Total interest"
                value={result.totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              />
              <ResultStat
                label="Total payment"
                value={result.totalPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              />
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">Enter valid loan details to see your EMI breakdown.</p>
        )
      }
    />
  );
}
