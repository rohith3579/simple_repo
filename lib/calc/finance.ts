export function loanEmi(principal: number, annualRatePct: number, tenureMonths: number) {
  const r = annualRatePct / 12 / 100;
  const n = tenureMonths;
  const emi =
    r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;
  return { emi, totalPayment, totalInterest };
}

export function compoundInterest(
  principal: number,
  annualRatePct: number,
  years: number,
  compoundsPerYear: number
) {
  const r = annualRatePct / 100;
  const n = compoundsPerYear;
  const maturity = principal * Math.pow(1 + r / n, n * years);
  const interestEarned = maturity - principal;
  return { maturity, interestEarned };
}

export function simpleInterest(principal: number, annualRatePct: number, years: number) {
  const interest = (principal * annualRatePct * years) / 100;
  const totalAmount = principal + interest;
  return { interest, totalAmount };
}

export function sipFutureValue(monthlyInvestment: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 12 / 100;
  const n = years * 12;
  const futureValue =
    r === 0
      ? monthlyInvestment * n
      : monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  const invested = monthlyInvestment * n;
  const returns = futureValue - invested;
  return { futureValue, invested, returns };
}

export function discountAndTax(price: number, discountPct: number, taxPct: number) {
  const discountAmount = price * (discountPct / 100);
  const discountedPrice = price - discountAmount;
  const taxAmount = discountedPrice * (taxPct / 100);
  const finalPrice = discountedPrice + taxAmount;
  return { discountAmount, discountedPrice, taxAmount, finalPrice };
}
