"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Zap, Shield, FileText } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { TimeCardCalculator } from "@/components/TimeCardCalculator";
import { STATE_PAYCHECK_DATA } from "@/data/states";

const FAQS = [
  {
    q: "How do I calculate total work hours on a time card?",
    a: "Enter your daily Clock In and Clock Out times along with any unpaid lunch break in minutes. StubMint automatically subtracts breaks, converts totals to both decimal hours (e.g. 40.50 hrs) and hours/minutes (40h 30m), and calculates regular vs. overtime pay.",
  },
  {
    q: "How does overtime calculation work?",
    a: "Under US federal FLSA rules, non-exempt employees earn 1.5x their regular hourly rate for hours worked over 40 in a workweek. If you work in California or a state with daily overtime, simply check 'Daily OT after 8 hrs'.",
  },
  {
    q: "Does StubMint save my time card data?",
    a: "Yes, your entries are automatically saved locally in your browser so you never lose your week's hours if you refresh. Nothing is sent to external servers—your payroll data stays 100% private.",
  },
  {
    q: "Can I convert my weekly time card into an invoice?",
    a: "Yes! Click '1-Click Convert to Invoice' right below the summary bar to pre-fill your total billable hours and hourly rate into our free Invoice PDF Generator.",
  },
];

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "StubMint Time Card Calculator",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <PageShell>
      {(openPro) => (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />

          <section className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6">
            <div className="mb-6 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Zap className="h-3.5 w-3.5" />
                Instant • No Sign-Up • 0 Pop-Up Ads
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Free Time Card Calculator
              </h1>
              <p className="mt-2 text-base text-slate-600">
                Calculate weekly work hours, unpaid lunch breaks, overtime
                (1.5x / 2x), and gross pay in real time. Export clean PDFs or
                convert to an invoice in one click.
              </p>
            </div>

            <TimeCardCalculator onOpenPro={openPro} />
          </section>

          {/* Value Props */}
          <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                <h2 className="mt-3 text-base font-bold text-slate-900">
                  Built for Real Payroll Rules
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Supports overnight shifts, 5/10/15-minute clock rounding, weekly
                  40-hour FLSA overtime, and daily 8-hour overtime.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <Shield className="h-6 w-6 text-emerald-600" />
                <h2 className="mt-3 text-base font-bold text-slate-900">
                  100% Private Local Storage
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Your hours and pay rates never leave your device. Auto-saves
                  locally so you can update your timesheet all week.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <FileText className="h-6 w-6 text-emerald-600" />
                <h2 className="mt-3 text-base font-bold text-slate-900">
                  Timesheet to Invoice in 1 Click
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Freelancer or contractor? Send your calculated hours straight
                  to our Invoice Maker to bill clients immediately.
                </p>
              </div>
            </div>
          </section>

          {/* State Paycheck Links (Programmatic SEO Internal Linking) */}
          <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Estimate Your Take-Home Pay by US State (50 States)
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Want to know what your paycheck looks like after Federal, FICA,
                    and State taxes? Pick your state below:
                  </p>
                </div>
                <Link
                  href="/paycheck"
                  className="text-sm font-semibold text-emerald-600 hover:underline"
                >
                  View All 50 States →
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {STATE_PAYCHECK_DATA.filter((st) =>
                  ["texas", "new-york", "florida", "illinois", "california"].includes(st.slug)
                ).map((st) => (
                  <Link
                    key={st.slug}
                    href={`/paycheck/${st.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-500 hover:bg-emerald-50/40"
                  >
                    <span>{st.name}</span>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-600" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section for Rich Snippets */}
          <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 space-y-4">
              {FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-base font-bold text-slate-900">
                    {item.q}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </PageShell>
  );
}
