"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, FileSpreadsheet, Clock } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { TimesheetGridCalculator } from "@/components/TimesheetGridCalculator";
import { STATE_PAYCHECK_DATA } from "@/data/states";

const TIMESHEET_FAQS = [
  {
    q: "What is the difference between a time card and a timesheet calculator?",
    a: "A time card calculator typically focuses on daily clock-in and clock-out punches, while a weekly timesheet calculator summarizes total billable and payroll hours across Monday–Sunday for HR approval, client billing, or CSV/PDF reporting.",
  },
  {
    q: "Can I export my weekly timesheet to CSV or Excel?",
    a: "Yes! Click 'Export CSV' below the summary bar to download a clean spreadsheet-ready timesheet showing daily hours, regular vs. overtime breakdown, and gross pay.",
  },
  {
    q: "How are decimal hours calculated on a timesheet?",
    a: "StubMint converts minutes into exact decimal hours (for example, 7 hours and 30 minutes becomes 7.50 hours) and optionally rounds shifts to the nearest 5, 10, or 15 minutes for payroll compliance.",
  },
  {
    q: "Can freelancers turn a weekly timesheet into an invoice?",
    a: "Yes—click '1-Click Convert to Invoice' to transfer your total weekly hours and hourly rate directly into StubMint's PDF Invoice Generator.",
  },
];

export function TimesheetClientPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "StubMint Weekly Timesheet Calculator",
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
                <CalendarDays className="h-3.5 w-3.5" />
                Weekly Payroll & Client Billing • Free CSV / PDF
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Free Weekly Timesheet Calculator
              </h1>
              <p className="mt-2 text-base text-slate-600">
                Track Monday–Sunday employee or contractor hours, deduct unpaid
                breaks, calculate 1.5x/2x overtime, and export payroll-ready
                CSV or PDF timesheets instantly.
              </p>
            </div>

            <TimesheetGridCalculator onOpenPro={openPro} />
          </section>

          <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <FileSpreadsheet className="h-6 w-6 text-emerald-600" />
                <h2 className="mt-3 text-base font-bold text-slate-900">
                  Payroll-Ready CSV & PDF
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Download structured weekly timesheets for accountants, HR
                  teams, or client sign-off without creating an account.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <Clock className="h-6 w-6 text-emerald-600" />
                <h2 className="mt-3 text-base font-bold text-slate-900">
                  Decimal Hours + Rounding
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Automatically converts HH:MM shifts to decimal payroll hours
                  with optional 5, 10, or 15-minute rounding rules.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <CalendarDays className="h-6 w-6 text-emerald-600" />
                <h2 className="mt-3 text-base font-bold text-slate-900">
                  Built for Teams & Freelancers
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Switch seamlessly between weekly overtime thresholds and
                  1-click client invoicing from the same timesheet.
                </p>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Check Your Net Pay After State Taxes
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Once your weekly timesheet gross pay is ready, estimate your
                    take-home paycheck by US state:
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
                  ["texas", "new-york", "florida", "illinois", "california"].includes(
                    st.slug
                  )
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

          <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Timesheet Calculator FAQs
            </h2>
            <div className="mt-5 space-y-4">
              {TIMESHEET_FAQS.map((item) => (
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
