"use client";

import { useMemo, useState } from "react";
import { CalculatorShell } from "@/components/CalculatorShell";
import { Field } from "@/components/ui/Field";
import { NumberInput } from "@/components/ui/NumberInput";
import { Select } from "@/components/ui/Select";
import { ResultStat } from "@/components/ui/ResultStat";
import { convertUnit, UNIT_OPTIONS, UnitCategory } from "@/lib/calc/math";
import { findCalculator } from "@/lib/calculators";

const meta = findCalculator("math", "unit-converter")!;

const CATEGORIES: { id: UnitCategory; label: string }[] = [
  { id: "length", label: "Length" },
  { id: "weight", label: "Weight" },
  { id: "volume", label: "Volume" },
  { id: "temperature", label: "Temperature" },
];

export default function UnitConverterPage() {
  const [category, setCategory] = useState<UnitCategory>("length");
  const [from, setFrom] = useState(UNIT_OPTIONS.length[0].value);
  const [to, setTo] = useState(UNIT_OPTIONS.length[1].value);
  const [value, setValue] = useState("1");

  function changeCategory(next: UnitCategory) {
    setCategory(next);
    const options = UNIT_OPTIONS[next];
    setFrom(options[0].value);
    setTo(options[1]?.value ?? options[0].value);
  }

  const result = useMemo(() => {
    const v = parseFloat(value);
    if (!Number.isFinite(v)) return null;
    return convertUnit(v, from, to, category);
  }, [value, from, to, category]);

  const options = UNIT_OPTIONS[category];

  return (
    <CalculatorShell
      domain="math"
      title={meta.title}
      description={meta.description}
      inputs={
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => changeCategory(c.id)}
                className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                  category === c.id
                    ? "border-accent/40 bg-accent/10 text-accent"
                    : "border-card-border hover:border-accent/30"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <Field label="Value">
            <NumberInput value={value} onValueChange={setValue} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="From">
              <Select value={from} onChange={(e) => setFrom(e.target.value)}>
                {options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="To">
              <Select value={to} onChange={(e) => setTo(e.target.value)}>
                {options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </div>
      }
      results={
        result !== null ? (
          <ResultStat
            label={`${value || 0} ${from} equals`}
            value={result.toLocaleString(undefined, { maximumFractionDigits: 6 })}
            suffix={to}
            emphasis
          />
        ) : (
          <p className="text-sm text-muted">Enter a valid value.</p>
        )
      }
    />
  );
}
