"use client";

import { PageShell } from "@/components/PageShell";
import { InvoiceGenerator } from "@/components/InvoiceGenerator";
import { FileText } from "lucide-react";

export function InvoiceClientPage() {
  return (
    <PageShell>
      {() => (
        <section className="mx-auto max-w-5xl px-4 pt-8 pb-12 sm:px-6">
          <div className="mb-6 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <FileText className="h-3.5 w-3.5" />
              Instant PDF • No Account Needed
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Free Online Invoice Generator
            </h1>
            <p className="mt-2 text-base text-slate-600">
              Create clean, client-ready PDF invoices in seconds. Works
              seamlessly with hours imported from your StubMint Time Card.
            </p>
          </div>

          <InvoiceGenerator />
        </section>
      )}
    </PageShell>
  );
}
