function startOfDay(d: Date) {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

export function calculateAge(birthDate: Date, asOf: Date = new Date()) {
  const from = startOfDay(birthDate);
  const to = startOfDay(asOf);

  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.floor((to.getTime() - from.getTime()) / 86400000);

  let nextBirthday = new Date(to.getFullYear(), from.getMonth(), from.getDate());
  if (nextBirthday.getTime() < to.getTime()) {
    nextBirthday = new Date(to.getFullYear() + 1, from.getMonth(), from.getDate());
  }
  const daysToNextBirthday = Math.ceil((nextBirthday.getTime() - to.getTime()) / 86400000);

  return { years, months, days, totalDays, daysToNextBirthday };
}

export function dateDifference(start: Date, end: Date) {
  const a = startOfDay(start);
  const b = startOfDay(end);
  const diffMs = Math.abs(b.getTime() - a.getTime());
  const totalDays = Math.round(diffMs / 86400000);
  const weeks = Math.floor(totalDays / 7);
  const remainderDays = totalDays % 7;
  const months = Math.abs(
    (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth())
  );
  const years = Math.abs(b.getFullYear() - a.getFullYear());
  return { totalDays, weeks, remainderDays, months, years };
}

export function countdownParts(target: Date, now: Date = new Date()) {
  const diffMs = target.getTime() - now.getTime();
  const isPast = diffMs <= 0;
  const abs = Math.abs(diffMs);
  const days = Math.floor(abs / 86400000);
  const hours = Math.floor((abs % 86400000) / 3600000);
  const minutes = Math.floor((abs % 3600000) / 60000);
  const seconds = Math.floor((abs % 60000) / 1000);
  return { isPast, days, hours, minutes, seconds };
}

export function workdaysBetween(start: Date, end: Date) {
  let a = startOfDay(start);
  let b = startOfDay(end);
  let sign = 1;
  if (a.getTime() > b.getTime()) {
    [a, b] = [b, a];
    sign = -1;
  }
  let count = 0;
  const cursor = new Date(a);
  while (cursor.getTime() <= b.getTime()) {
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) count++;
    cursor.setDate(cursor.getDate() + 1);
  }
  return { workdays: count * sign };
}
