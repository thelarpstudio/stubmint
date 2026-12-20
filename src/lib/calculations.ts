export interface DayEntry {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  breakMinutes: number;
  enabled: boolean;
}

export type RoundingOption = "none" | "5" | "10" | "15";

export interface TimeCardConfig {
  hourlyRate: number;
  overtimeMultiplier: number;
  weeklyOvertimeThreshold: number;
  dailyOvertimeThreshold: number | null;
  rounding: RoundingOption;
  currencySymbol: string;
}

export interface DayResult {
  id: string;
  day: string;
  rawHours: number;
  roundedHours: number;
  regularHours: number;
  overtimeHours: number;
  grossPay: number;
}

export interface TimeCardSummary {
  days: DayResult[];
  totalHours: number;
  regularHours: number;
  overtimeHours: number;
  regularPay: number;
  overtimePay: number;
  grossPay: number;
}

function parseTimeToMinutes(time: string): number | null {
  if (!time || !time.includes(":")) return null;
  const [hStr, mStr] = time.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

function roundMinutes(minutes: number, rounding: RoundingOption): number {
  if (rounding === "none") return minutes;
  const step = Number(rounding);
  return Math.round(minutes / step) * step;
}

export function calculateTimeCard(
  entries: DayEntry[],
  config: TimeCardConfig
): TimeCardSummary {
  const dailyComputed = entries.map((entry) => {
    if (!entry.enabled) {
      return { id: entry.id, day: entry.day, rawHours: 0, roundedHours: 0 };
    }
    const startMin = parseTimeToMinutes(entry.startTime);
    const endMin = parseTimeToMinutes(entry.endTime);
    if (startMin === null || endMin === null) {
      return { id: entry.id, day: entry.day, rawHours: 0, roundedHours: 0 };
    }
    let diffMin = endMin - startMin;
    if (diffMin < 0) diffMin += 24 * 60; // overnight shift
    const netMin = Math.max(0, diffMin - Math.max(0, entry.breakMinutes || 0));
    const roundedMin = roundMinutes(netMin, config.rounding);
    return {
      id: entry.id,
      day: entry.day,
      rawHours: netMin / 60,
      roundedHours: roundedMin / 60,
    };
  });

  let remainingRegular = config.weeklyOvertimeThreshold;
  let totalRegular = 0;
  let totalOvertime = 0;

  const days: DayResult[] = dailyComputed.map((d) => {
    let reg = d.roundedHours;
    let ot = 0;

    if (config.dailyOvertimeThreshold !== null && d.roundedHours > config.dailyOvertimeThreshold) {
      reg = config.dailyOvertimeThreshold;
      ot = d.roundedHours - config.dailyOvertimeThreshold;
    }

    if (reg > remainingRegular) {
      const overflow = reg - remainingRegular;
      reg = remainingRegular;
      ot += overflow;
      remainingRegular = 0;
    } else {
      remainingRegular -= reg;
    }

    totalRegular += reg;
    totalOvertime += ot;

    const dayPay =
      reg * config.hourlyRate +
      ot * config.hourlyRate * config.overtimeMultiplier;

    return {
      id: d.id,
      day: d.day,
      rawHours: d.rawHours,
      roundedHours: d.roundedHours,
      regularHours: reg,
      overtimeHours: ot,
      grossPay: dayPay,
    };
  });

  const regularPay = totalRegular * config.hourlyRate;
  const overtimePay =
    totalOvertime * config.hourlyRate * config.overtimeMultiplier;

  return {
    days,
    totalHours: totalRegular + totalOvertime,
    regularHours: totalRegular,
    overtimeHours: totalOvertime,
    regularPay,
    overtimePay,
    grossPay: regularPay + overtimePay,
  };
}

export function formatHoursMinutes(decimalHours: number): string {
  const totalMinutes = Math.round(decimalHours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${h}h ${m.toString().padStart(2, "0")}m`;
}

export interface PaycheckEstimate {
  grossAnnual: number;
  grossPeriod: number;
  federalTax: number;
  socialSecurity: number;
  medicare: number;
  stateTax: number;
  totalTaxes: number;
  netPay: number;
  effectiveTaxRate: number;
}

export function estimatePaycheck(params: {
  grossPerPeriod: number;
  periodsPerYear: number;
  filingStatus: "single" | "married";
  stateRateType: "none" | "flat" | "progressive" | "progressive_ny" | "progressive_ca";
  flatStateRate?: number;
}): PaycheckEstimate {
  const { grossPerPeriod, periodsPerYear, filingStatus, stateRateType, flatStateRate = 0 } = params;
  const grossAnnual = Math.max(0, grossPerPeriod * periodsPerYear);

  // Standard deduction estimate
  const stdDeduction = filingStatus === "single" ? 15000 : 30000;
  const taxableFed = Math.max(0, grossAnnual - stdDeduction);

  // Simplified 2025/2026 Federal brackets (Single)
  const brackets =
    filingStatus === "single"
      ? [
          [11925, 0.1],
          [48475, 0.12],
          [103350, 0.22],
          [197300, 0.24],
          [Infinity, 0.32],
        ]
      : [
          [23850, 0.1],
          [96950, 0.12],
          [206700, 0.22],
          [394600, 0.24],
          [Infinity, 0.32],
        ];

  let fedAnnual = 0;
  let prev = 0;
  for (const [limit, rate] of brackets) {
    if (taxableFed <= prev) break;
    const slice = Math.min(taxableFed, limit) - prev;
    fedAnnual += slice * rate;
    prev = limit;
  }

  const ssAnnual = Math.min(grossAnnual, 176100) * 0.062;
  const medicareAnnual = grossAnnual * 0.0145;

  let stateAnnual = 0;
  if (stateRateType === "flat") {
    stateAnnual = grossAnnual * flatStateRate;
  } else if (stateRateType === "progressive") {
    const stTaxable = Math.max(0, grossAnnual - (filingStatus === "single" ? 6000 : 12000));
    stateAnnual = stTaxable * flatStateRate;
  } else if (stateRateType === "progressive_ny") {
    const nyTaxable = Math.max(0, grossAnnual - (filingStatus === "single" ? 8000 : 16050));
    stateAnnual = nyTaxable * 0.055;
  } else if (stateRateType === "progressive_ca") {
    const caTaxable = Math.max(0, grossAnnual - (filingStatus === "single" ? 5540 : 11080));
    stateAnnual = caTaxable * 0.065;
  }

  const federalTax = fedAnnual / periodsPerYear;
  const socialSecurity = ssAnnual / periodsPerYear;
  const medicare = medicareAnnual / periodsPerYear;
  const stateTax = stateAnnual / periodsPerYear;
  const totalTaxes = federalTax + socialSecurity + medicare + stateTax;
  const netPay = Math.max(0, grossPerPeriod - totalTaxes);
  const effectiveTaxRate = grossPerPeriod > 0 ? (totalTaxes / grossPerPeriod) * 100 : 0;

  return {
    grossAnnual,
    grossPeriod: grossPerPeriod,
    federalTax,
    socialSecurity,
    medicare,
    stateTax,
    totalTaxes,
    netPay,
    effectiveTaxRate,
  };
}
