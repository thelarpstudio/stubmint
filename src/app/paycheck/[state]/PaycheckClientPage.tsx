"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { StatePaycheckCalculator } from "@/components/StatePaycheckCalculator";
import { StatePaycheckConfig, STATE_PAYCHECK_DATA } from "@/data/states";

export function PaycheckClientPage({
  stateConfig,
}: {
  stateConfig: StatePaycheckConfig;
}) {
  return (
    <PageShell>
      {() => (
        <>
          <section className="mx-auto max-w-5xl px-4 pt-8 pb-8 sm:px-6">
            <div className="mb-6 max-w-3xl">
              <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                2026 Estimate • {stateConfig.name} ({stateConfig.abbr})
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
              <h2 className="text-lg font-bold text-slate-900">
                Key {stateConfig.name} Payroll & Tax Rules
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
              {stateConfig.name} Paycheck FAQs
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
