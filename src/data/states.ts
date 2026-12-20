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
  note?: string;
}

const RAW_STATES: RawStateSeed[] = [
  { slug: "alabama", name: "Alabama", abbr: "AL", type: "progressive", rate: 0.045, summary: "2%–5% Progressive State Tax" },
  { slug: "alaska", name: "Alaska", abbr: "AK", type: "none", rate: 0, summary: "0% State Income Tax" },
  { slug: "arizona", name: "Arizona", abbr: "AZ", type: "flat", rate: 0.025, summary: "2.5% Flat State Tax" },
  { slug: "arkansas", name: "Arkansas", abbr: "AR", type: "progressive", rate: 0.039, summary: "2%–3.9% Progressive State Tax" },
  { slug: "california", name: "California", abbr: "CA", type: "progressive_ca", rate: 0.065, summary: "1%–13.3% Progressive State Tax", note: "California also enforces daily overtime (1.5x after 8 hours/day, 2x after 12 hours/day)." },
  { slug: "colorado", name: "Colorado", abbr: "CO", type: "flat", rate: 0.044, summary: "4.4% Flat State Tax" },
  { slug: "connecticut", name: "Connecticut", abbr: "CT", type: "progressive", rate: 0.05, summary: "2%–6.99% Progressive State Tax" },
  { slug: "delaware", name: "Delaware", abbr: "DE", type: "progressive", rate: 0.052, summary: "2.2%–6.6% Progressive State Tax" },
  { slug: "florida", name: "Florida", abbr: "FL", type: "none", rate: 0, summary: "0% State Income Tax" },
  { slug: "georgia", name: "Georgia", abbr: "GA", type: "flat", rate: 0.0539, summary: "5.39% Flat State Tax" },
  { slug: "hawaii", name: "Hawaii", abbr: "HI", type: "progressive", rate: 0.065, summary: "1.4%–11% Progressive State Tax" },
  { slug: "idaho", name: "Idaho", abbr: "ID", type: "flat", rate: 0.05695, summary: "5.695% Flat State Tax" },
  { slug: "illinois", name: "Illinois", abbr: "IL", type: "flat", rate: 0.0495, summary: "4.95% Flat State Tax" },
  { slug: "indiana", name: "Indiana", abbr: "IN", type: "flat", rate: 0.03, summary: "3.0% Flat State Tax" },
  { slug: "iowa", name: "Iowa", abbr: "IA", type: "flat", rate: 0.038, summary: "3.8% Flat State Tax" },
  { slug: "kansas", name: "Kansas", abbr: "KS", type: "progressive", rate: 0.052, summary: "5.2%–5.58% Progressive State Tax" },
  { slug: "kentucky", name: "Kentucky", abbr: "KY", type: "flat", rate: 0.04, summary: "4.0% Flat State Tax" },
  { slug: "louisiana", name: "Louisiana", abbr: "LA", type: "flat", rate: 0.03, summary: "3.0% Flat State Tax" },
  { slug: "maine", name: "Maine", abbr: "ME", type: "progressive", rate: 0.058, summary: "5.8%–7.15% Progressive State Tax" },
  { slug: "maryland", name: "Maryland", abbr: "MD", type: "progressive", rate: 0.0475, summary: "2%–5.75% Progressive State Tax" },
  { slug: "massachusetts", name: "Massachusetts", abbr: "MA", type: "flat", rate: 0.05, summary: "5.0% Flat State Tax" },
  { slug: "michigan", name: "Michigan", abbr: "MI", type: "flat", rate: 0.0425, summary: "4.25% Flat State Tax" },
  { slug: "minnesota", name: "Minnesota", abbr: "MN", type: "progressive", rate: 0.062, summary: "5.35%–9.85% Progressive State Tax" },
  { slug: "mississippi", name: "Mississippi", abbr: "MS", type: "flat", rate: 0.044, summary: "4.4% Flat State Tax" },
  { slug: "missouri", name: "Missouri", abbr: "MO", type: "progressive", rate: 0.045, summary: "2%–4.7% Progressive State Tax" },
  { slug: "montana", name: "Montana", abbr: "MT", type: "progressive", rate: 0.05, summary: "4.7%–5.9% Progressive State Tax" },
  { slug: "nebraska", name: "Nebraska", abbr: "NE", type: "progressive", rate: 0.048, summary: "2.46%–5.2% Progressive State Tax" },
  { slug: "nevada", name: "Nevada", abbr: "NV", type: "none", rate: 0, summary: "0% State Income Tax" },
  { slug: "new-hampshire", name: "New Hampshire", abbr: "NH", type: "none", rate: 0, summary: "0% Wage Income Tax" },
  { slug: "new-jersey", name: "New Jersey", abbr: "NJ", type: "progressive", rate: 0.055, summary: "1.4%–10.75% Progressive State Tax" },
  { slug: "new-mexico", name: "New Mexico", abbr: "NM", type: "progressive", rate: 0.047, summary: "1.7%–5.9% Progressive State Tax" },
  { slug: "new-york", name: "New York", abbr: "NY", type: "progressive_ny", rate: 0.055, summary: "4%–10.9% Progressive State Tax", note: "NY Paid Family Leave (PFL) and NYC/Yonkers local taxes may apply depending on your city." },
  { slug: "north-carolina", name: "North Carolina", abbr: "NC", type: "flat", rate: 0.0425, summary: "4.25% Flat State Tax" },
  { slug: "north-dakota", name: "North Dakota", abbr: "ND", type: "flat", rate: 0.0195, summary: "1.95%–2.5% Low State Tax" },
  { slug: "ohio", name: "Ohio", abbr: "OH", type: "progressive", rate: 0.032, summary: "2.75%–3.5% Progressive State Tax" },
  { slug: "oklahoma", name: "Oklahoma", abbr: "OK", type: "progressive", rate: 0.045, summary: "0.25%–4.75% Progressive State Tax" },
  { slug: "oregon", name: "Oregon", abbr: "OR", type: "progressive", rate: 0.075, summary: "4.75%–9.9% Progressive State Tax" },
  { slug: "pennsylvania", name: "Pennsylvania", abbr: "PA", type: "flat", rate: 0.0307, summary: "3.07% Flat State Tax" },
  { slug: "rhode-island", name: "Rhode Island", abbr: "RI", type: "progressive", rate: 0.045, summary: "3.75%–5.99% Progressive State Tax" },
  { slug: "south-carolina", name: "South Carolina", abbr: "SC", type: "progressive", rate: 0.052, summary: "0%–6.2% Progressive State Tax" },
  { slug: "south-dakota", name: "South Dakota", abbr: "SD", type: "none", rate: 0, summary: "0% State Income Tax" },
  { slug: "tennessee", name: "Tennessee", abbr: "TN", type: "none", rate: 0, summary: "0% State Income Tax" },
  { slug: "texas", name: "Texas", abbr: "TX", type: "none", rate: 0, summary: "0% State Income Tax" },
  { slug: "utah", name: "Utah", abbr: "UT", type: "flat", rate: 0.0455, summary: "4.55% Flat State Tax" },
  { slug: "vermont", name: "Vermont", abbr: "VT", type: "progressive", rate: 0.055, summary: "3.35%–8.75% Progressive State Tax" },
  { slug: "virginia", name: "Virginia", abbr: "VA", type: "progressive", rate: 0.05, summary: "2%–5.75% Progressive State Tax" },
  { slug: "washington", name: "Washington", abbr: "WA", type: "none", rate: 0, summary: "0% State Income Tax" },
  { slug: "west-virginia", name: "West Virginia", abbr: "WV", type: "progressive", rate: 0.045, summary: "2.22%–4.82% Progressive State Tax" },
  { slug: "wisconsin", name: "Wisconsin", abbr: "WI", type: "progressive", rate: 0.05, summary: "3.5%–7.65% Progressive State Tax" },
  { slug: "wyoming", name: "Wyoming", abbr: "WY", type: "none", rate: 0, summary: "0% State Income Tax" },
];

export const STATE_PAYCHECK_DATA: StatePaycheckConfig[] = RAW_STATES.map((s) => ({
  slug: s.slug,
  name: s.name,
  abbr: s.abbr,
  title: `${s.name} Paycheck & Pay Stub Calculator (2026) | StubMint`,
  metaDescription: `Free ${s.name} (${s.abbr}) paycheck calculator. Estimate ${s.name} state tax (${s.summary}), federal withholding, Social Security, Medicare, and take-home pay.`,
  h1: `${s.name} Paycheck Calculator`,
  subtitle: `Estimate your 2026 ${s.name} take-home pay instantly. Includes Federal income tax, FICA (6.2% + 1.45%), and ${s.name} (${s.summary}).`,
  stateRateType: s.type,
  flatStateRate: s.rate,
  taxSummary: s.summary,
  highlights: [
    s.type === "none"
      ? `${s.name} levies 0% state personal income tax on regular wages and salaries.`
      : `${s.name} applies ${s.summary} in addition to federal income tax.`,
    "Standard Federal progressive brackets plus 6.2% Social Security & 1.45% Medicare (FICA) are automatically calculated.",
    s.note || "Non-exempt hourly workers follow FLSA overtime rules: 1.5x regular hourly rate for hours over 40 per workweek.",
  ],
  faqs: [
    {
      q: `What taxes are withheld from a ${s.name} paycheck?`,
      a:
        s.type === "none"
          ? `${s.name} has 0% state income tax on wages, so only Federal Income Tax, Social Security (6.2%), and Medicare (1.45%) are withheld from your gross paycheck.`
          : `A ${s.name} paycheck typically withholds Federal Income Tax, Social Security (6.2%), Medicare (1.45%), and ${s.name} State Income Tax (${s.summary}).`,
    },
    {
      q: `Can I calculate my weekly hours before estimating my ${s.name} paycheck?`,
      a: "Yes! Use StubMint's Free Time Card Calculator on the homepage to total your regular and overtime hours, then estimate your net take-home pay here.",
    },
  ],
}));
