import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-700">
      <Link href="/" className="text-sm font-semibold text-emerald-600 hover:underline">
        ← Back to StubMint
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-2 text-xs text-slate-400">Last updated: December 20, 2026</p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed">
        <p>
          StubMint (operated by <strong>PT THE LARP STUDIO</strong>) is designed with a
          privacy-first architecture. All time card calculations, hourly rates, paycheck
          estimates, and PDF/CSV exports run locally inside your web browser.
        </p>
        <p>
          We do not transmit or sell your entered work hours, wages, or client invoice
          details to external servers. Local browser storage (<code>localStorage</code>)
          is used solely to preserve your convenience state between page refreshes.
        </p>
        <p>
          For privacy questions, contact us at{" "}
          <a href="mailto:thelarpstudio@gmail.com" className="text-emerald-600 underline">
            thelarpstudio@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
  );
}
