"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { StatePaycheckCalculator } from "@/components/StatePaycheckCalculator";
import { StatePaycheckConfig, STATE_PAYCHECK_DATA } from "@/data/states";
import { estimatePaycheck } from "@/lib/calculations";

const SAMPLE_PAY_LEVELS = [
  { label: "$18 / hr", sub: "$37,440 / yr", annual: 37440 },
  { label: "$25 / hr", sub: "$52,000 / yr", annual: 52000 },
  { label: "$35 / hr", sub: "$72,800 / yr", annual: 72800 },
  { label: "$50,000 / yr", sub: "$24.04 / hr", annual: 50000 },
  { label: "$75,000 / yr", sub: "$36.06 / hr", annual: 75000 },
  { label: "$100,000 / yr", sub: "$48.08 / hr", annual: 100000 },
];

function formatUsd(amount: number): string {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function PaycheckClientPage({
  stateConfig,
}: {
  stateConfig: StatePaycheckConfig;
}) {
  const sampleRows = SAMPLE_PAY_LEVELS.map((item) => {
    const biweeklyGross = item.annual / 26;
    const est = estimatePaycheck({
      grossPerPeriod: biweeklyGross,
      periodsPerYear: 26,
      filingStatus: "single",
      stateRateType: stateConfig.stateRateType,
      flatStateRate: stateConfig.flatStateRate,
    });
    return {
      ...item,
      biweeklyGross,
      fedAndFica: est.federalTax + est.socialSecurity + est.medicare,
      stateTax: est.stateTax,
      netPay: est.netPay,
      effectiveRate: est.effectiveTaxRate,
    };
  });

  return (
    <PageShell>
      {() => (
        <>
          <section className="mx-auto max-w-5xl px-4 pt-8 pb-8 sm:px-6">
            <div className="mb-6 max-w-3xl">
              <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                2026 Estimate • {stateConfig.name} ({stateConfig.abbr}) • Min Wage ${stateConfig.minimumWage.toFixed(2)}/hr
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {stateConfig.h1}
              </h1>
              <p className="mt-2 text-base text-slate-600">
                {stateConfig.subtitle}
              </p>
            </div>

            <StatePaycheckCalculator stateConfig={stateConfig} />
          </section>

          <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    2026 {stateConfig.name} Hourly &amp; Salary Take-Home Pay Examples
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Estimated bi-weekly pay (26 periods/year, Single filer, 40 hrs/week for hourly rates) in {stateConfig.name} ({stateConfig.abbr}).
                  </p>
                </div>
                <Link
                  href="/"
                  className="text-xs font-semibold text-emerald-600 hover:underline"
                >
                  Calculate hours &amp; overtime →
                </Link>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      <th className="py-2.5 pr-3">Pay Rate</th>
                      <th className="py-2.5 px-3">Bi-Weekly Gross</th>
                      <th className="py-2.5 px-3">Fed + FICA</th>
                      <th className="py-2.5 px-3">{stateConfig.abbr} State Tax</th>
                      <th className="py-2.5 px-3">Est. Net Pay</th>
                      <th className="py-2.5 pl-3 text-right">Eff. Tax</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sampleRows.map((row) => (
                      <tr key={row.label} className="hover:bg-slate-50/70">
                        <td className="py-2.5 pr-3">
                          <div className="font-semibold text-slate-900">{row.label}</div>
                          <div className="text-xs text-slate-500">{row.sub}</div>
                        </td>
                        <td className="py-2.5 px-3 text-slate-700">
                          {formatUsd(row.biweeklyGross)}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600">
                          -{formatUsd(row.fedAndFica)}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600">
                          {row.stateTax > 0 ? `-${formatUsd(row.stateTax)}` : "$0"}
                        </td>
                        <td className="py-2.5 px-3 font-bold text-emerald-700">
                          {formatUsd(row.netPay)}
                        </td>
                        <td className="py-2.5 pl-3 text-right text-slate-600">
                          {row.effectiveRate.toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold text-slate-900">
                Key {stateConfig.name} ({stateConfig.abbr}) Payroll &amp; Tax Rules
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                {stateConfig.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
            <h2 className="text-xl font-bold text-slate-900">
              {stateConfig.name} Paycheck &amp; Payroll FAQs
            </h2>
            <div className="mt-4 space-y-3">
              {stateConfig.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-base font-bold text-slate-900">
                    {faq.q}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-bold text-slate-900">
                Other State Paycheck Calculators
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {STATE_PAYCHECK_DATA.filter(
                  (s) => s.slug !== stateConfig.slug
                ).map((st) => (
                  <Link
                    key={st.slug}
                    href={`/paycheck/${st.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-700"
                  >
                    {st.name} ({st.abbr})
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </PageShell>
  );
}
