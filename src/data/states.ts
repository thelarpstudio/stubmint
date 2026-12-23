export interface StatePaycheckConfig {
  slug: string;
  name: string;
  abbr: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  stateRateType: "none" | "flat" | "progressive" | "progressive_ny" | "progressive_ca";
  flatStateRate?: number;
  taxSummary: string;
  minimumWage: number;
  highlights: string[];
  faqs: { q: string; a: string }[];
}

interface RawStateSeed {
  slug: string;
  name: string;
  abbr: string;
  type: "none" | "flat" | "progressive" | "progressive_ny" | "progressive_ca";
  rate: number;
  summary: string;
  minWage: number;
  note?: string;
}

const RAW_STATES: RawStateSeed[] = [
  { slug: "alabama", name: "Alabama", abbr: "AL", type: "progressive", rate: 0.045, summary: "2%–5% Progressive State Tax", minWage: 7.25 },
  { slug: "alaska", name: "Alaska", abbr: "AK", type: "none", rate: 0, summary: "0% State Income Tax", minWage: 11.91 },
  { slug: "arizona", name: "Arizona", abbr: "AZ", type: "flat", rate: 0.025, summary: "2.5% Flat State Tax", minWage: 14.70 },
  { slug: "arkansas", name: "Arkansas", abbr: "AR", type: "progressive", rate: 0.039, summary: "2%–3.9% Progressive State Tax", minWage: 11.00 },
  { slug: "california", name: "California", abbr: "CA", type: "progressive_ca", rate: 0.065, summary: "1%–13.3% Progressive State Tax", minWage: 16.50, note: "California also enforces daily overtime (1.5x after 8 hours/day, 2x after 12 hours/day)." },
  { slug: "colorado", name: "Colorado", abbr: "CO", type: "flat", rate: 0.044, summary: "4.4% Flat State Tax", minWage: 14.81 },
  { slug: "connecticut", name: "Connecticut", abbr: "CT", type: "progressive", rate: 0.05, summary: "2%–6.99% Progressive State Tax", minWage: 16.35 },
  { slug: "delaware", name: "Delaware", abbr: "DE", type: "progressive", rate: 0.052, summary: "2.2%–6.6% Progressive State Tax", minWage: 15.00 },
  { slug: "florida", name: "Florida", abbr: "FL", type: "none", rate: 0, summary: "0% State Income Tax", minWage: 13.00 },
  { slug: "georgia", name: "Georgia", abbr: "GA", type: "flat", rate: 0.0539, summary: "5.39% Flat State Tax", minWage: 7.25 },
  { slug: "hawaii", name: "Hawaii", abbr: "HI", type: "progressive", rate: 0.065, summary: "1.4%–11% Progressive State Tax", minWage: 14.00 },
  { slug: "idaho", name: "Idaho", abbr: "ID", type: "flat", rate: 0.05695, summary: "5.695% Flat State Tax", minWage: 7.25 },
  { slug: "illinois", name: "Illinois", abbr: "IL", type: "flat", rate: 0.0495, summary: "4.95% Flat State Tax", minWage: 15.00 },
  { slug: "indiana", name: "Indiana", abbr: "IN", type: "flat", rate: 0.03, summary: "3.0% Flat State Tax", minWage: 7.25 },
  { slug: "iowa", name: "Iowa", abbr: "IA", type: "flat", rate: 0.038, summary: "3.8% Flat State Tax", minWage: 7.25 },
  { slug: "kansas", name: "Kansas", abbr: "KS", type: "progressive", rate: 0.052, summary: "5.2%–5.58% Progressive State Tax", minWage: 7.25 },
  { slug: "kentucky", name: "Kentucky", abbr: "KY", type: "flat", rate: 0.04, summary: "4.0% Flat State Tax", minWage: 7.25 },
  { slug: "louisiana", name: "Louisiana", abbr: "LA", type: "flat", rate: 0.03, summary: "3.0% Flat State Tax", minWage: 7.25 },
  { slug: "maine", name: "Maine", abbr: "ME", type: "progressive", rate: 0.058, summary: "5.8%–7.15% Progressive State Tax", minWage: 14.65 },
  { slug: "maryland", name: "Maryland", abbr: "MD", type: "progressive", rate: 0.0475, summary: "2%–5.75% Progressive State Tax", minWage: 15.00 },
  { slug: "massachusetts", name: "Massachusetts", abbr: "MA", type: "flat", rate: 0.05, summary: "5.0% Flat State Tax", minWage: 15.00 },
  { slug: "michigan", name: "Michigan", abbr: "MI", type: "flat", rate: 0.0425, summary: "4.25% Flat State Tax", minWage: 12.48 },
  { slug: "minnesota", name: "Minnesota", abbr: "MN", type: "progressive", rate: 0.062, summary: "5.35%–9.85% Progressive State Tax", minWage: 11.13 },
  { slug: "mississippi", name: "Mississippi", abbr: "MS", type: "flat", rate: 0.044, summary: "4.4% Flat State Tax", minWage: 7.25 },
  { slug: "missouri", name: "Missouri", abbr: "MO", type: "progressive", rate: 0.045, summary: "2%–4.7% Progressive State Tax", minWage: 13.75 },
  { slug: "montana", name: "Montana", abbr: "MT", type: "progressive", rate: 0.05, summary: "4.7%–5.9% Progressive State Tax", minWage: 10.55 },
  { slug: "nebraska", name: "Nebraska", abbr: "NE", type: "progressive", rate: 0.048, summary: "2.46%–5.2% Progressive State Tax", minWage: 13.50 },
  { slug: "nevada", name: "Nevada", abbr: "NV", type: "none", rate: 0, summary: "0% State Income Tax", minWage: 12.00 },
  { slug: "new-hampshire", name: "New Hampshire", abbr: "NH", type: "none", rate: 0, summary: "0% Wage Income Tax", minWage: 7.25 },
  { slug: "new-jersey", name: "New Jersey", abbr: "NJ", type: "progressive", rate: 0.055, summary: "1.4%–10.75% Progressive State Tax", minWage: 15.49 },
  { slug: "new-mexico", name: "New Mexico", abbr: "NM", type: "progressive", rate: 0.047, summary: "1.7%–5.9% Progressive State Tax", minWage: 12.00 },
  { slug: "new-york", name: "New York", abbr: "NY", type: "progressive_ny", rate: 0.055, summary: "4%–10.9% Progressive State Tax", minWage: 15.50, note: "NY Paid Family Leave (PFL) and NYC/Yonkers local taxes may apply depending on your city." },
  { slug: "north-carolina", name: "North Carolina", abbr: "NC", type: "flat", rate: 0.0425, summary: "4.25% Flat State Tax", minWage: 7.25 },
  { slug: "north-dakota", name: "North Dakota", abbr: "ND", type: "flat", rate: 0.0195, summary: "1.95%–2.5% Low State Tax", minWage: 7.25 },
  { slug: "ohio", name: "Ohio", abbr: "OH", type: "progressive", rate: 0.032, summary: "2.75%–3.5% Progressive State Tax", minWage: 10.70 },
  { slug: "oklahoma", name: "Oklahoma", abbr: "OK", type: "progressive", rate: 0.045, summary: "0.25%–4.75% Progressive State Tax", minWage: 7.25 },
  { slug: "oregon", name: "Oregon", abbr: "OR", type: "progressive", rate: 0.075, summary: "4.75%–9.9% Progressive State Tax", minWage: 14.70 },
  { slug: "pennsylvania", name: "Pennsylvania", abbr: "PA", type: "flat", rate: 0.0307, summary: "3.07% Flat State Tax", minWage: 7.25 },
  { slug: "rhode-island", name: "Rhode Island", abbr: "RI", type: "progressive", rate: 0.045, summary: "3.75%–5.99% Progressive State Tax", minWage: 15.00 },
  { slug: "south-carolina", name: "South Carolina", abbr: "SC", type: "progressive", rate: 0.052, summary: "0%–6.2% Progressive State Tax", minWage: 7.25 },
  { slug: "south-dakota", name: "South Dakota", abbr: "SD", type: "none", rate: 0, summary: "0% State Income Tax", minWage: 11.50 },
  { slug: "tennessee", name: "Tennessee", abbr: "TN", type: "none", rate: 0, summary: "0% State Income Tax", minWage: 7.25 },
  { slug: "texas", name: "Texas", abbr: "TX", type: "none", rate: 0, summary: "0% State Income Tax", minWage: 7.25 },
  { slug: "utah", name: "Utah", abbr: "UT", type: "flat", rate: 0.0455, summary: "4.55% Flat State Tax", minWage: 7.25 },
  { slug: "vermont", name: "Vermont", abbr: "VT", type: "progressive", rate: 0.055, summary: "3.35%–8.75% Progressive State Tax", minWage: 14.01 },
  { slug: "virginia", name: "Virginia", abbr: "VA", type: "progressive", rate: 0.05, summary: "2%–5.75% Progressive State Tax", minWage: 12.41 },
  { slug: "washington", name: "Washington", abbr: "WA", type: "none", rate: 0, summary: "0% State Income Tax", minWage: 16.66 },
  { slug: "west-virginia", name: "West Virginia", abbr: "WV", type: "progressive", rate: 0.045, summary: "2.22%–4.82% Progressive State Tax", minWage: 8.75 },
  { slug: "wisconsin", name: "Wisconsin", abbr: "WI", type: "progressive", rate: 0.05, summary: "3.5%–7.65% Progressive State Tax", minWage: 7.25 },
  { slug: "wyoming", name: "Wyoming", abbr: "WY", type: "none", rate: 0, summary: "0% State Income Tax", minWage: 7.25 },
];

export const STATE_PAYCHECK_DATA: StatePaycheckConfig[] = RAW_STATES.map((s) => {
  const minWageFormatted = `$${s.minWage.toFixed(2)}/hr`;
  const minWageNote =
    s.minWage === 7.25
      ? `${s.name} follows the federal minimum wage baseline of $7.25/hr for covered non-exempt workers.`
      : `${s.name} sets a state minimum wage of ${minWageFormatted} (higher than the $7.25/hr federal baseline).`;

  return {
    slug: s.slug,
    name: s.name,
    abbr: s.abbr,
    title: `${s.name} (${s.abbr}) Paycheck & Payroll Calculator — Hourly & Salary (2026) | StubMint`,
    metaDescription: `Free ${s.name} (${s.abbr}) hourly & salary paycheck calculator. Estimate 2026 ${s.name} payroll taxes (${s.summary}), federal withholding, FICA, and net take-home pay.`,
    h1: `${s.name} (${s.abbr}) Paycheck & Payroll Calculator`,
    subtitle: `Estimate your 2026 ${s.name} hourly or salary take-home pay instantly. Includes Federal income tax, FICA (6.2% + 1.45%), and ${s.name} payroll withholding (${s.summary}).`,
    stateRateType: s.type,
    flatStateRate: s.rate,
    taxSummary: s.summary,
    minimumWage: s.minWage,
    highlights: [
      s.type === "none"
        ? `${s.name} (${s.abbr}) levies 0% state personal income tax on regular hourly wages and salaries.`
        : `${s.name} (${s.abbr}) applies ${s.summary} on taxable wages in addition to federal payroll taxes.`,
      minWageNote,
      "Federal progressive tax brackets plus FICA (6.2% Social Security up to the wage cap + 1.45% Medicare) are calculated automatically.",
      s.note ||
        `Non-exempt hourly employees in ${s.name} follow FLSA overtime rules: 1.5x regular hourly rate for hours worked over 40 in a workweek.`,
    ],
    faqs: [
      {
        q: `What payroll taxes are withheld from a ${s.name} (${s.abbr}) paycheck?`,
        a:
          s.type === "none"
            ? `${s.name} has 0% state income tax on wages, so only Federal Income Tax, Social Security (6.2%), and Medicare (1.45%) are withheld from your gross paycheck.`
            : `A ${s.name} paycheck typically withholds Federal Income Tax, Social Security (6.2%), Medicare (1.45%), and ${s.name} State Income Tax (${s.summary}).`,
      },
      {
        q: `How do I use this ${s.name} hourly paycheck calculator?`,
        a: `Multiply your hourly rate by your hours worked for the pay period (for example, 80 hours bi-weekly at $25/hr = $2,000 gross), then enter that gross pay above. The ${s.abbr} minimum wage baseline is ${minWageFormatted}.`,
      },
      {
        q: `How does overtime pay work for hourly workers in ${s.name}?`,
        a: s.note
          ? `${s.note} You can track daily shifts and overtime hours using StubMint's Time Card Calculator before estimating net pay.`
          : `Under federal FLSA rules applicable in ${s.name}, non-exempt hourly workers earn at least 1.5x their regular hourly rate for hours worked beyond 40 in a workweek.`,
      },
      {
        q: `Can I calculate my weekly hours before estimating my ${s.name} take-home pay?`,
        a: `Yes! Use StubMint's Free Time Card Calculator on the homepage to total your regular and overtime hours, then bring your gross pay here to estimate your ${s.name} net paycheck.`,
      },
    ],
  };
});
