import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-700">
      <Link href="/" className="text-sm font-semibold text-emerald-600 hover:underline">
        ← Back to StubMint
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Terms of Service</h1>
      <p className="mt-2 text-xs text-slate-400">Last updated: December 20, 2026</p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed">
        <p>
          StubMint (operated by <strong>PT THE LARP STUDIO</strong>) provides time card,
          timesheet, paycheck estimation, and invoice formatting tools for informational
          and planning purposes.
        </p>
        <p>
          Tax and paycheck figures are estimates based on standard federal and state
          guidelines and do not constitute formal tax, legal, or accounting advice.
          Always verify final payroll withholdings with a certified payroll provider or CPA.
        </p>
      </div>
    </main>
  );
}
