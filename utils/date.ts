// utils/date.ts
export const pad = (n: number) => String(n).padStart(2, "0");

export const formatYYYYMM = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; // 2025-07

export const formatYYYY = (d: Date) => String(d.getFullYear()); // 2025
