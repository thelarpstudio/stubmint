import Link from "next/link";
import { STATE_PAYCHECK_DATA } from "@/data/states";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">StubMint</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Fast, accurate, ad-free time card, paycheck, and invoice tools
              built for hourly workers, freelancers, and small teams.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Time & Billing Tools
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/" className="hover:text-emerald-600">
                  Time Card Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/timesheet-calculator"
                  className="hover:text-emerald-600"
                >
                  Weekly Timesheet Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/invoice-generator"
                  className="hover:text-emerald-600"
                >
                  Free Online Invoice Generator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              US State Paycheck Tools
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              {STATE_PAYCHECK_DATA.filter((st) =>
                ["texas", "new-york", "florida", "illinois", "california"].includes(st.slug)
              ).map((st) => (
                <li key={st.slug}>
                  <Link
                    href={`/paycheck/${st.slug}`}
                    className="hover:text-emerald-600"
                  >
                    {st.name} Paycheck Calculator ({st.abbr})
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/paycheck"
                  className="font-semibold text-emerald-600 hover:underline"
                >
                  All 50 US States →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Legal & Studio
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/privacy" className="hover:text-emerald-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-emerald-600">
                  Terms of Service
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-[11px] text-slate-400">
              Operated by PT THE LARP STUDIO. Calculations are estimates for
              planning purposes.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} StubMint — PT THE LARP STUDIO. All
          rights reserved.
        </div>
      </div>
    </footer>
  );
}
