import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { STATE_PAYCHECK_DATA } from "@/data/states";

export const metadata: Metadata = {
  title: "All 50 US State Paycheck Calculators (2026) | StubMint",
  description:
    "Browse free 2026 paycheck and take-home pay calculators for all 50 US states. Instant federal, FICA, and state income tax estimates by StubMint.",
  alternates: { canonical: "/paycheck" },
};

export default function PaycheckDirectoryPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/" className="text-sm font-semibold text-emerald-600 hover:underline">
        ← Back to Time Card Calculator
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        US State Paycheck Calculators (All 50 States)
      </h1>
      <p className="mt-2 max-w-2xl text-base text-slate-600">
        Select any US state below to estimate your 2026 net take-home pay after
        Federal income tax, Social Security, Medicare, and state withholdings.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {STATE_PAYCHECK_DATA.map((st) => (
          <Link
            key={st.slug}
            href={`/paycheck/${st.slug}`}
            className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition hover:border-emerald-500 hover:bg-emerald-50/40"
          >
            <div>
              <div className="text-sm font-bold text-slate-900">
                {st.name} ({st.abbr})
              </div>
              <div className="text-xs text-slate-500">{st.taxSummary}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-600" />
          </Link>
        ))}
      </div>
    </main>
  );
}
