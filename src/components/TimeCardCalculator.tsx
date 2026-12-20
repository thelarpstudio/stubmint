"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  FileSpreadsheet,
  FileText,
  RotateCcw,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import {
  DayEntry,
  RoundingOption,
  calculateTimeCard,
  formatHoursMinutes,
} from "@/lib/calculations";
import { exportTimeCardCSV, exportTimeCardPDF } from "@/lib/pdfExport";
import { trackEvent } from "@/lib/analytics";

const DEFAULT_ENTRIES: DayEntry[] = [
  { id: "mon", day: "Monday", startTime: "09:00", endTime: "17:30", breakMinutes: 30, enabled: true },
  { id: "tue", day: "Tuesday", startTime: "09:00", endTime: "17:30", breakMinutes: 30, enabled: true },
  { id: "wed", day: "Wednesday", startTime: "09:00", endTime: "17:30", breakMinutes: 30, enabled: true },
  { id: "thu", day: "Thursday", startTime: "09:00", endTime: "17:30", breakMinutes: 30, enabled: true },
  { id: "fri", day: "Friday", startTime: "09:00", endTime: "17:30", breakMinutes: 30, enabled: true },
  { id: "sat", day: "Saturday", startTime: "09:00", endTime: "13:00", breakMinutes: 0, enabled: false },
  { id: "sun", day: "Sunday", startTime: "09:00", endTime: "13:00", breakMinutes: 0, enabled: false },
];

interface TimeCardCalculatorProps {
  onOpenPro: () => void;
}

export function TimeCardCalculator({ onOpenPro }: TimeCardCalculatorProps) {
  const router = useRouter();
  const [entries, setEntries] = useState<DayEntry[]>(DEFAULT_ENTRIES);
  const [workerName, setWorkerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [hourlyRate, setHourlyRate] = useState(25);
  const [overtimeMultiplier, setOvertimeMultiplier] = useState(1.5);
  const [weeklyOtThreshold, setWeeklyOtThreshold] = useState(40);
  const [dailyOtEnabled, setDailyOtEnabled] = useState(false);
  const [rounding, setRounding] = useState<RoundingOption>("none");
  const [copied, setCopied] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("stubmint_timecard_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.entries)) setEntries(parsed.entries);
        if (typeof parsed.hourlyRate === "number") setHourlyRate(parsed.hourlyRate);
        if (typeof parsed.workerName === "string") setWorkerName(parsed.workerName);
        if (typeof parsed.companyName === "string") setCompanyName(parsed.companyName);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        "stubmint_timecard_v1",
        JSON.stringify({ entries, hourlyRate, workerName, companyName })
      );
    } catch {
      // ignore
    }
  }, [entries, hourlyRate, workerName, companyName, hydrated]);

  const summary = useMemo(
    () =>
      calculateTimeCard(entries, {
        hourlyRate,
        overtimeMultiplier,
        weeklyOvertimeThreshold: weeklyOtThreshold,
        dailyOvertimeThreshold: dailyOtEnabled ? 8 : null,
        rounding,
        currencySymbol: "$",
      }),
    [entries, hourlyRate, overtimeMultiplier, weeklyOtThreshold, dailyOtEnabled, rounding]
  );

  const updateEntry = (id: string, patch: Partial<DayEntry>) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  };

  const handleCopySummary = () => {
    const text = [
      `Time Card Summary (${workerName || "Weekly"})`,
      ...summary.days
        .filter((_, idx) => entries[idx]?.enabled)
        .map(
          (d) =>
            `${d.day}: ${d.roundedHours.toFixed(2)} hrs ($${d.grossPay.toFixed(2)})`
        ),
      `Total Hours: ${summary.totalHours.toFixed(2)} hrs (${formatHoursMinutes(summary.totalHours)})`,
      `Regular: ${summary.regularHours.toFixed(2)} hrs | Overtime: ${summary.overtimeHours.toFixed(2)} hrs`,
      `Gross Pay: $${summary.grossPay.toFixed(2)}`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    trackEvent("copy_summary", { tool: "timecard" });
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConvertToInvoice = () => {
    trackEvent("convert_to_invoice", { source: "timecard" });
    const params = new URLSearchParams({
      hours: summary.totalHours.toFixed(2),
      rate: hourlyRate.toString(),
      from: workerName || "",
      to: companyName || "",
    });
    router.push(`/invoice-generator?${params.toString()}`);
  };

  const handleReset = () => {
    setEntries(DEFAULT_ENTRIES);
    setHourlyRate(25);
    setDailyOtEnabled(false);
    setRounding("none");
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      {/* Top Meta & Config Bar */}
      <div className="grid gap-4 border-b border-slate-100 pb-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Your Name (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Alex Rivera"
            value={workerName}
            onChange={(e) => setWorkerName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Client / Company (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Acme Builders"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Hourly Rate ($/hr)
          </label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={hourlyRate}
            onChange={(e) => setHourlyRate(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Time Rounding
          </label>
          <select
            value={rounding}
            onChange={(e) => setRounding(e.target.value as RoundingOption)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          >
            <option value="none">Exact Minute (No Rounding)</option>
            <option value="5">Nearest 5 Minutes</option>
            <option value="10">Nearest 10 Minutes</option>
            <option value="15">Nearest 15 Minutes</option>
          </select>
        </div>
      </div>

      {/* Overtime Rules */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600">
        <label className="flex items-center gap-2 font-medium">
          <span>Weekly OT after:</span>
          <input
            type="number"
            min={1}
            max={80}
            value={weeklyOtThreshold}
            onChange={(e) => setWeeklyOtThreshold(Number(e.target.value) || 40)}
            className="w-16 rounded-md border border-slate-200 px-2 py-1 text-center font-semibold"
          />
          <span>hrs</span>
        </label>

        <label className="flex items-center gap-2 font-medium">
          <span>OT Rate:</span>
          <select
            value={overtimeMultiplier}
            onChange={(e) => setOvertimeMultiplier(Number(e.target.value))}
            className="rounded-md border border-slate-200 bg-white px-2 py-1 font-semibold"
          >
            <option value={1.5}>1.5x (Time & Half)</option>
            <option value={2}>2.0x (Double Time)</option>
            <option value={1}>1.0x (No OT Bonus)</option>
          </select>
        </label>

        <label className="flex cursor-pointer items-center gap-2 font-medium">
          <input
            type="checkbox"
            checked={dailyOtEnabled}
            onChange={(e) => setDailyOtEnabled(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          <span>Daily OT after 8 hrs (CA Rule)</span>
        </label>

        <button
          onClick={handleReset}
          className="ml-auto inline-flex items-center gap-1 text-slate-400 hover:text-slate-700 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Time Entries Table */}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <th className="py-2.5 pr-3">Day</th>
              <th className="px-2 py-2.5">Clock In</th>
              <th className="px-2 py-2.5">Clock Out</th>
              <th className="px-2 py-2.5">Unpaid Break (min)</th>
              <th className="px-2 py-2.5 text-right">Total Hours</th>
              <th className="py-2.5 pl-2 text-right">Gross Pay</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {entries.map((entry, idx) => {
              const res = summary.days[idx];
              return (
                <tr
                  key={entry.id}
                  className={entry.enabled ? "bg-white" : "bg-slate-50/70 opacity-60"}
                >
                  <td className="py-2.5 pr-3">
                    <label className="flex cursor-pointer items-center gap-2.5 font-medium text-slate-800">
                      <input
                        type="checkbox"
                        checked={entry.enabled}
                        onChange={(e) =>
                          updateEntry(entry.id, { enabled: e.target.checked })
                        }
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span>{entry.day}</span>
                    </label>
                  </td>
                  <td className="px-2 py-2">
                    <input
                      type="time"
                      disabled={!entry.enabled}
                      value={entry.startTime}
                      onChange={(e) =>
                        updateEntry(entry.id, { startTime: e.target.value })
                      }
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm focus:border-emerald-500 focus:outline-none disabled:bg-slate-100"
                    />
                  </td>
                  <td className="px-2 py-2">
                    <input
                      type="time"
                      disabled={!entry.enabled}
                      value={entry.endTime}
                      onChange={(e) =>
                        updateEntry(entry.id, { endTime: e.target.value })
                      }
                      className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm focus:border-emerald-500 focus:outline-none disabled:bg-slate-100"
                    />
                  </td>
                  <td className="px-2 py-2">
                    <input
                      type="number"
                      min={0}
                      max={240}
                      disabled={!entry.enabled}
                      value={entry.breakMinutes}
                      onChange={(e) =>
                        updateEntry(entry.id, {
                          breakMinutes: Number(e.target.value) || 0,
                        })
                      }
                      className="w-24 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm focus:border-emerald-500 focus:outline-none disabled:bg-slate-100"
                    />
                  </td>
                  <td className="px-2 py-2 text-right font-mono text-sm font-semibold text-slate-800">
                    {entry.enabled ? (
                      <>
                        {res.roundedHours.toFixed(2)}{" "}
                        <span className="text-xs font-normal text-slate-400">
                          ({formatHoursMinutes(res.roundedHours)})
                        </span>
                      </>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="py-2 pl-2 text-right font-mono text-sm font-semibold text-emerald-700">
                    {entry.enabled ? `$${res.grossPay.toFixed(2)}` : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Summary Banner */}
      <div className="mt-6 grid gap-4 rounded-xl bg-slate-900 p-5 text-white sm:grid-cols-4">
        <div>
          <span className="text-xs font-medium text-slate-400">Total Hours</span>
          <div className="mt-1 text-2xl font-bold font-mono">
            {summary.totalHours.toFixed(2)}{" "}
            <span className="text-xs font-normal text-slate-400">hrs</span>
          </div>
          <span className="text-xs text-emerald-400">
            {formatHoursMinutes(summary.totalHours)}
          </span>
        </div>

        <div>
          <span className="text-xs font-medium text-slate-400">Regular Hours</span>
          <div className="mt-1 text-xl font-bold font-mono">
            {summary.regularHours.toFixed(2)} hrs
          </div>
          <span className="text-xs text-slate-400">
            ${summary.regularPay.toFixed(2)} base
          </span>
        </div>

        <div>
          <span className="text-xs font-medium text-slate-400">Overtime Hours</span>
          <div className="mt-1 text-xl font-bold font-mono text-amber-400">
            {summary.overtimeHours.toFixed(2)} hrs
          </div>
          <span className="text-xs text-slate-400">
            ${summary.overtimePay.toFixed(2)} OT pay
          </span>
        </div>

        <div className="sm:text-right">
          <span className="text-xs font-medium text-slate-400">
            Estimated Gross Pay
          </span>
          <div className="mt-1 text-3xl font-extrabold font-mono text-emerald-400">
            ${summary.grossPay.toFixed(2)}
          </div>
          <span className="text-xs text-slate-400">Before tax withholdings</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          onClick={() => {
            trackEvent("export_pdf", { tool: "timecard" });
            exportTimeCardPDF(
              summary,
              workerName,
              companyName,
              hourlyRate,
              "$",
              false
            );
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          Download PDF Summary
        </button>

        <button
          onClick={handleConvertToInvoice}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100 cursor-pointer"
        >
          <FileText className="h-4 w-4" />
          1-Click Convert to Invoice
        </button>

        <button
          onClick={() => {
            trackEvent("export_csv", { tool: "timecard" });
            exportTimeCardCSV(summary, workerName, "$");
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
        >
          <FileSpreadsheet className="h-4 w-4 text-slate-500" />
          Export CSV
        </button>

        <button
          onClick={handleCopySummary}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-slate-500" />
              Copy Text
            </>
          )}
        </button>

        <button
          onClick={() => {
            trackEvent("open_pro_modal", { source: "timecard" });
            onOpenPro();
          }}
          className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          Remove PDF watermark with Pro
        </button>
      </div>
    </div>
  );
}
