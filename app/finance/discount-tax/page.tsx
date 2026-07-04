"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { ResultStat } from "@/components/ui/ResultStat";
import { discountAndTax } from "@/lib/calc/finance";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("finance", "discount-tax")!;

export default function DiscountTaxPage() {
  const [price, setPrice] = useState("1200");
  const [discount, setDiscount] = useState("20");
  const [tax, setTax] = useState("8");

  const result = useMemo(() => {
    const p = parseFloat(price);
    const d = parseFloat(discount);
    const t = parseFloat(tax);
    if (!(p >= 0) || !(d >= 0) || !(t >= 0)) return null;
    return discountAndTax(p, d, t);
  }, [price, discount, tax]);

  return (
    <CalculatorShell
      domain="finance"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <Field label="Original price">
            <NumberInput value={price} onValueChange={setPrice} min={0} />
          </Field>
          <Field label="Discount">
            <NumberInput value={discount} onValueChange={setDiscount} suffix="%" min={0} max={100} />
          </Field>
          <Field label="Sales tax">
            <NumberInput value={tax} onValueChange={setTax} suffix="%" min={0} />
          </Field>
        </div>
      }
      results={
        result ? (
          <div className="space-y-4">
            <ResultStat
              label="Final price"
              value={result.finalPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              emphasis
            />
            <div className="grid grid-cols-2 gap-4">
              <ResultStat
                label="You save"
                value={result.discountAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              />
              <ResultStat
                label="Tax added"
                value={result.taxAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              />
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted">Enter valid values to calculate the final price.</p>
        )
      }
    />
  );
}
