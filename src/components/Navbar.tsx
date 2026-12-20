"use client";

import Link from "next/link";
import { Clock, FileText, DollarSign, Sparkles } from "lucide-react";

interface NavbarProps {
  onOpenPro?: () => void;
}

export function Navbar({ onOpenPro }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Stub<span className="text-emerald-600">Mint</span>
            </span>
            <span className="ml-2 hidden rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 sm:inline-block">
              2026
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link href="/" className="hover:text-emerald-600 transition-colors">
            Time Card
          </Link>
          <Link
            href="/timesheet-calculator"
            className="hover:text-emerald-600 transition-colors"
          >
            Timesheet
          </Link>
          <Link
            href="/paycheck/texas"
            className="flex items-center gap-1 hover:text-emerald-600 transition-colors"
          >
            <DollarSign className="h-3.5 w-3.5" />
            Paycheck Tax
          </Link>
          <Link
            href="/invoice-generator"
            className="flex items-center gap-1 hover:text-emerald-600 transition-colors"
          >
            <FileText className="h-3.5 w-3.5" />
            Invoice Maker
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {onOpenPro ? (
            <button
              onClick={onOpenPro}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              StubMint Pro
            </button>
          ) : (
            <Link
              href="/#pro"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              StubMint Pro
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
