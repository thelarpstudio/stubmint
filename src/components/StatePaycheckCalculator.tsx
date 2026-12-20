"use client";

import { useState, useMemo } from "react";
import { DollarSign, ShieldCheck } from "lucide-react";
import { StatePaycheckConfig } from "@/data/states";
import { estimatePaycheck } from "@/lib/calculations";

interface StatePaycheckCalculatorProps {
  stateConfig: StatePaycheckConfig;
}

export function StatePaycheckCalculator({
  stateConfig,
}: StatePaycheckCalculatorProps) {
  const [grossPay, setGrossPay] = useState(2500);
  const [frequency, setFrequency] = useState<"weekly" | "biweekly" | "semimonthly" | "monthly">("biweekly");
  const [filingStatus, setFilingStatus] = useState<"single" | "married">("single");

  const periodsMap = {
    weekly: 52,
    biweekly: 26,
    semimonthly: 24,
    monthly: 12,
  };

  const estimate = useMemo(
    () =>
      estimatePaycheck({
        grossPerPeriod: grossPay,
        periodsPerYear: periodsMap[frequency],
        filingStatus,
        stateRateType: stateConfig.stateRateType,
        flatStateRate: stateConfig.flatStateRate,
      }),
    [grossPay, frequency, filingStatus, stateConfig]
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Gross Pay Per Paycheck ($)
            </label>
            <div className="relative mt-1">
              <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="number"
                min={0}
                step={50}
                value={grossPay}
                onChange={(e) => setGrossPay(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-base font-bold text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Pay Frequency
              </label>
              <select
                value={frequency}
                onChange={(e) =>
                  setFrequency(
                    e.target.value as "weekly" | "biweekly" | "semimonthly" | "monthly"
                  )
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium focus:border-emerald-500 focus:outline-none"
              >
                <option value="weekly">Weekly (52/yr)</option>
                <option value="biweekly">Bi-Weekly (26/yr)</option>
                <option value="semimonthly">Semi-Monthly (24/yr)</option>
                <option value="monthly">Monthly (12/yr)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Filing Status
              </label>
              <select
                value={filingStatus}
                onChange={(e) =>
                  setFilingStatus(e.target.value as "single" | "married")
                }
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium focus:border-emerald-500 focus:outline-none"
              >
                <option value="single">Single</option>
                <option value="married">Married Filing Jointly</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50/70 p-3.5 text-xs text-emerald-900">
            <div className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              {stateConfig.name} Tax Rule: {stateConfig.taxSummary}
            </div>
            <p className="mt-1 text-emerald-800/80">
              Annualized Gross: ${estimate.grossAnnual.toLocaleString("en-US", { maximumFractionDigits: 0 })}/yr
            </p>
          </div>
        </div>

        {/* Breakdown */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-900 p-5 text-white">
          <div>
            <span className="text-xs font-medium text-slate-400">
              Estimated Take-Home Pay ({stateConfig.abbr})
            </span>
            <div className="mt-1 text-4xl font-extrabold font-mono text-emerald-400">
              ${estimate.netPay.toFixed(2)}
            </div>
            <span className="text-xs text-slate-400">
              Effective tax rate: {estimate.effectiveTaxRate.toFixed(1)}%
            </span>
          </div>

          <div className="mt-5 space-y-2 border-t border-slate-800 pt-4 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Federal Income Tax</span>
              <span className="font-mono font-semibold">
                -${estimate.federalTax.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Social Security (6.2%)</span>
              <span className="font-mono font-semibold">
                -${estimate.socialSecurity.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Medicare (1.45%)</span>
              <span className="font-mono font-semibold">
                -${estimate.medicare.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">
                {stateConfig.name} State Tax
              </span>
              <span className="font-mono font-semibold text-emerald-300">
                -${estimate.stateTax.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
