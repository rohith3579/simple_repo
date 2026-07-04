export function bmi(weightKg: number, heightCm: number) {
  const heightM = heightCm / 100;
  const value = weightKg / (heightM * heightM);
  let category: string;
  if (value < 18.5) category = "Underweight";
  else if (value < 25) category = "Normal weight";
  else if (value < 30) category = "Overweight";
  else category = "Obese";
  return { value, category };
}

export type Gender = "male" | "female";
export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "very_active";

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: "Sedentary (little/no exercise)",
  light: "Lightly active (1-3 days/week)",
  moderate: "Moderately active (3-5 days/week)",
  active: "Very active (6-7 days/week)",
  very_active: "Extremely active (athlete/physical job)",
};

export function bmrAndTdee(
  gender: Gender,
  weightKg: number,
  heightCm: number,
  age: number,
  activity: ActivityLevel
) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const bmr = gender === "male" ? base + 5 : base - 161;
  const tdee = bmr * ACTIVITY_MULTIPLIERS[activity];
  return { bmr, tdee };
}

export function bodyFatPercentage(
  gender: Gender,
  waistCm: number,
  neckCm: number,
  heightCm: number,
  hipCm?: number
) {
  let value: number;
  if (gender === "male") {
    value =
      495 /
        (1.0324 -
          0.19077 * Math.log10(waistCm - neckCm) +
          0.15456 * Math.log10(heightCm)) -
      450;
  } else {
    const hip = hipCm ?? 0;
    value =
      495 /
        (1.29579 -
          0.35004 * Math.log10(waistCm + hip - neckCm) +
          0.221 * Math.log10(heightCm)) -
      450;
  }
  return { value };
}

export function idealWeight(gender: Gender, heightCm: number) {
  const heightIn = heightCm / 2.54;
  const inchesOver5Feet = Math.max(heightIn - 60, 0);
  const base = gender === "male" ? 50 : 45.5;
  const idealKg = base + 2.3 * inchesOver5Feet;
  return {
    idealKg,
    rangeLowKg: idealKg * 0.9,
    rangeHighKg: idealKg * 1.1,
  };
}

export function waterIntake(weightKg: number, activityMinutesPerDay: number) {
  const baseMl = weightKg * 35;
  const activityMl = Math.floor(activityMinutesPerDay / 30) * 350;
  const totalMl = baseMl + activityMl;
  return { totalLiters: totalMl / 1000 };
}
