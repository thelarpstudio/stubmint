"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { jsPDF } from "jspdf";
import { trackEvent } from "@/lib/analytics";
import {
  Plus,
  Trash2,
  Download,
  FileSpreadsheet,
  FileText,
  RotateCcw,
  Sparkles,
} from "lucide-react";

interface ProjectRow {
  id: string;
  project: string;
  rate: number;
  hours: [number, number, number, number, number, number, number]; // Mon..Sun
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const DEFAULT_ROWS: ProjectRow[] = [
  {
    id: "p1",
    project: "Client Website Redesign",
    rate: 45,
    hours: [4, 5, 4, 6, 3, 0, 0],
  },
  {
    id: "p2",
    project: "API & Database Maintenance",
    rate: 60,
    hours: [2, 1.5, 3, 1, 2.5, 0, 0],
  },
];

export function TimesheetGridCalculator({
  onOpenPro,
}: {
  onOpenPro: () => void;
}) {
  const router = useRouter();
  const [rows, setRows] = useState<ProjectRow[]>(DEFAULT_ROWS);
  const [workerName, setWorkerName] = useState("");
  const [weekLabel, setWeekLabel] = useState("Current Week");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("stubmint_timesheet_grid_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.rows)) setRows(parsed.rows);
        if (typeof parsed.workerName === "string") setWorkerName(parsed.workerName);
        if (typeof parsed.weekLabel === "string") setWeekLabel(parsed.weekLabel);
      }
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        "stubmint_timesheet_grid_v1",
        JSON.stringify({ rows, workerName, weekLabel })
      );
    } catch {
      // ignore
    }
  }, [rows, workerName, weekLabel, hydrated]);

  const totals = useMemo(() => {
    const dayTotals = [0, 0, 0, 0, 0, 0, 0];
    let grandHours = 0;
    let grandBillable = 0;

    const rowSummaries = rows.map((r) => {
      const rowHours = r.hours.reduce((a, b) => a + b, 0);
      const rowPay = rowHours * r.rate;
      r.hours.forEach((h, idx) => {
        dayTotals[idx] += h;
      });
      grandHours += rowHours;
      grandBillable += rowPay;
      return { id: r.id, rowHours, rowPay };
    });

    return { dayTotals, grandHours, grandBillable, rowSummaries };
  }, [rows]);

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        project: "New Project / Task",
        rate: 40,
        hours: [0, 0, 0, 0, 0, 0, 0],
      },
    ]);
  };

  const removeRow = (id: string) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const updateRowMeta = (id: string, patch: Partial<ProjectRow>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const updateHour = (id: string, dayIdx: number, val: number) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const next = [...r.hours] as ProjectRow["hours"];
        next[dayIdx] = Math.max(0, Math.min(24, val));
        return { ...r, hours: next };
      })
    );
  };

  const handleExportCSV = () => {
    trackEvent("export_csv", { tool: "timesheet" });
    const header = ["Project / Task", "Rate ($/hr)", ...DAYS, "Total Hours", "Total ($)"];
    const body = rows.map((r, idx) => {
      const rs = totals.rowSummaries[idx];
      return [
        `"${r.project.replace(/"/g, '""')}"`,
        r.rate.toFixed(2),
        ...r.hours.map((h) => h.toFixed(2)),
        rs.rowHours.toFixed(2),
        rs.rowPay.toFixed(2),
      ];
    });
    body.push([
      "TOTAL",
      "",
      ...totals.dayTotals.map((d) => d.toFixed(2)),
      totals.grandHours.toFixed(2),
      totals.grandBillable.toFixed(2),
    ]);
    const csv = [header, ...body].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `weekly-timesheet-stubmint.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    trackEvent("export_pdf", { tool: "timesheet" });
    const doc = new jsPDF({ orientation: "landscape" });
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text("WEEKLY PROJECT TIMESHEET", 14, 20);

    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Prepared by: ${workerName || "Team Member"}`, 14, 28);
    doc.text(`Period: ${weekLabel}`, 14, 34);
    doc.text(`Generated: ${new Date().toLocaleDateString("en-US")}`, 220, 28);

    let y = 46;
    doc.setFillColor(241, 245, 249);
    doc.rect(14, y - 6, 268, 9, "F");
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text("Project / Task", 16, y);
    DAYS.forEach((d, idx) => doc.text(d, 105 + idx * 17, y));
    doc.text("Total Hrs", 226, y);
    doc.text("Billable", 256, y);

    y += 10;
    rows.forEach((r, rIdx) => {
      const rs = totals.rowSummaries[rIdx];
      doc.setTextColor(51, 65, 85);
      doc.text(r.project.slice(0, 32), 16, y);
      r.hours.forEach((h, idx) => doc.text(h.toString(), 105 + idx * 17, y));
      doc.text(rs.rowHours.toFixed(2), 226, y);
      doc.text(`$${rs.rowPay.toFixed(2)}`, 256, y);
      y += 8;
    });

    y += 4;
    doc.setDrawColor(16, 185, 129);
    doc.line(14, y, 282, y);
    y += 10;
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(`Total Weekly Hours: ${totals.grandHours.toFixed(2)} hrs`, 14, y);
    doc.text(`Total Billable Amount: $${totals.grandBillable.toFixed(2)}`, 210, y);

    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("Generated with StubMint Free (stubmint.app)", 14, 198);

    doc.save("weekly-timesheet-stubmint.pdf");
  };

  const handleConvertToInvoice = () => {
    trackEvent("convert_to_invoice", { source: "timesheet" });
    const avgRate =
      totals.grandHours > 0 ? totals.grandBillable / totals.grandHours : 0;
    const params = new URLSearchParams({
      hours: totals.grandHours.toFixed(2),
      rate: avgRate.toFixed(2),
      from: workerName || "",
    });
    router.push(`/invoice-generator?${params.toString()}`);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="grid gap-4 border-b border-slate-100 pb-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Contractor / Employee Name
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
            Week / Pay Period
          </label>
          <input
            type="text"
            placeholder="e.g. Dec 14 – Dec 20, 2026"
            value={weekLabel}
            onChange={(e) => setWeekLabel(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div className="flex items-end justify-end">
          <button
            onClick={() => setRows(DEFAULT_ROWS)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Grid
          </button>
        </div>
      </div>

      {/* Multi-Project Weekly Grid */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <th className="py-2.5 pr-3">Project / Task</th>
              <th className="px-2 py-2.5 w-24">Rate ($/hr)</th>
              {DAYS.map((d) => (
                <th key={d} className="px-1.5 py-2.5 text-center w-16">
                  {d}
                </th>
              ))}
              <th className="px-2 py-2.5 text-right">Total Hrs</th>
              <th className="py-2.5 pl-2 text-right">Amount</th>
              <th className="w-8" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, rIdx) => {
              const rs = totals.rowSummaries[rIdx];
              return (
                <tr key={row.id}>
                  <td className="py-2.5 pr-3">
                    <input
                      type="text"
                      value={row.project}
                      onChange={(e) =>
                        updateRowMeta(row.id, { project: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm font-medium focus:border-emerald-500 focus:outline-none"
                    />
                  </td>
                  <td className="px-2 py-2">
                    <input
                      type="number"
                      min={0}
                      step={1}
                      value={row.rate}
                      onChange={(e) =>
                        updateRowMeta(row.id, {
                          rate: Number(e.target.value) || 0,
                        })
                      }
                      className="w-20 rounded-lg border border-slate-200 px-2 py-1.5 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
                    />
                  </td>
                  {row.hours.map((h, dIdx) => (
                    <td key={dIdx} className="px-1 py-2">
                      <input
                        type="number"
                        min={0}
                        max={24}
                        step={0.25}
                        value={h}
                        onChange={(e) =>
                          updateHour(row.id, dIdx, Number(e.target.value) || 0)
                        }
                        className="w-14 rounded-lg border border-slate-200 px-1.5 py-1.5 text-center font-mono text-sm focus:border-emerald-500 focus:outline-none"
                      />
                    </td>
                  ))}
                  <td className="px-2 py-2 text-right font-mono font-semibold text-slate-800">
                    {rs.rowHours.toFixed(2)}
                  </td>
                  <td className="py-2 pl-2 text-right font-mono font-semibold text-emerald-700">
                    ${rs.rowPay.toFixed(2)}
                  </td>
                  <td className="pl-2 text-right">
                    <button
                      onClick={() => removeRow(row.id)}
                      aria-label="Remove project row"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-slate-200 bg-slate-50/80 font-semibold text-slate-800">
              <td className="py-2.5 pr-3 text-xs uppercase tracking-wider text-slate-500">
                Daily Totals
              </td>
              <td />
              {totals.dayTotals.map((dt, idx) => (
                <td key={idx} className="px-1 py-2.5 text-center font-mono text-xs">
                  {dt.toFixed(1)}h
                </td>
              ))}
              <td className="px-2 py-2.5 text-right font-mono text-sm font-bold">
                {totals.grandHours.toFixed(2)}
              </td>
              <td className="py-2.5 pl-2 text-right font-mono text-sm font-bold text-emerald-700">
                ${totals.grandBillable.toFixed(2)}
              </td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="mt-3">
        <button
          onClick={addRow}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Project / Task Row
        </button>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
        <button
          onClick={handleExportPDF}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          Download Timesheet PDF
        </button>

        <button
          onClick={handleConvertToInvoice}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100 cursor-pointer"
        >
          <FileText className="h-4 w-4" />
          1-Click Convert to Invoice
        </button>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
        >
          <FileSpreadsheet className="h-4 w-4 text-slate-500" />
          Export CSV
        </button>

        <button
          onClick={() => {
            trackEvent("open_pro_modal", { source: "timesheet" });
            onOpenPro();
          }}
          className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          Save multi-client templates with Pro
        </button>
      </div>
    </div>
  );
}
