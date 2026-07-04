"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { ResultStat } from "@/components/ui/ResultStat";
import { sipFutureValue } from "@/lib/calc/finance";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("finance", "sip-investment")!;

export default function SipInvestmentPage() {
  const [monthly, setMonthly] = useState("5000");
  const [rate, setRate] = useState("12");
  const [years, setYears] = useState("15");

  const result = useMemo(() => {
    const m = parseFloat(monthly);
    const r = parseFloat(rate);
    const y = parseFloat(years);
    if (!(m > 0) || !(r >= 0) || !(y > 0)) return null;
    return sipFutureValue(m, r, y);
  }, [monthly, rate, years]);

  return (
    <CalculatorShell
      domain="finance"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Monthly investment">
            <NumberInput value={monthly} onValueChange={setMonthly} min={0} />
          </Field>
          <Field label="Expected annual return">
            <NumberInput value={rate} onValueChange={setRate} suffix="%" min={0} step={0.1} />
          </Field>
          <Field label="Investment period">
            <NumberInput value={years} onValueChange={setYears} suffix="years" min={0} />
          </Field>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultStat
              label="Future value"
              value={result.futureValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              emphasis
            />
            <div className="grid grid-cols-2 gap-4">
              <ResultStat
                label="Invested amount"
                value={result.invested.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              />
              <ResultStat
                label="Est. returns"
                value={result.returns.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              />
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">Enter valid values to project your SIP growth.</p>
        )
      }
    />
  );
}
