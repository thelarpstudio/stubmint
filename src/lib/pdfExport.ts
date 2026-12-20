import { jsPDF } from "jspdf";
import { DayResult, TimeCardSummary, formatHoursMinutes } from "./calculations";

export function exportTimeCardCSV(
  summary: TimeCardSummary,
  workerName: string,
  currencySymbol: string
) {
  const headers = [
    "Day",
    "Decimal Hours",
    "Hours & Minutes",
    "Regular Hours",
    "Overtime Hours",
    `Gross Pay (${currencySymbol})`,
  ];
  const rows = summary.days.map((d: DayResult) => [
    d.day,
    d.roundedHours.toFixed(2),
    formatHoursMinutes(d.roundedHours),
    d.regularHours.toFixed(2),
    d.overtimeHours.toFixed(2),
    d.grossPay.toFixed(2),
  ]);

  rows.push([
    "TOTAL",
    summary.totalHours.toFixed(2),
    formatHoursMinutes(summary.totalHours),
    summary.regularHours.toFixed(2),
    summary.overtimeHours.toFixed(2),
    summary.grossPay.toFixed(2),
  ]);

  const csvContent =
    [headers, ...rows].map((e) => e.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${(workerName || "timesheet").toLowerCase().replace(/\s+/g, "-")}-stubmint.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportTimeCardPDF(
  summary: TimeCardSummary,
  workerName: string,
  companyName: string,
  hourlyRate: number,
  currencySymbol: string,
  isPro: boolean
) {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text("WEEKLY TIME CARD SUMMARY", 14, 22);

  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(`Employee / Contractor: ${workerName || "Team Member"}`, 14, 32);
  doc.text(`Company / Client: ${companyName || "N/A"}`, 14, 38);
  doc.text(`Hourly Rate: ${currencySymbol}${hourlyRate.toFixed(2)}/hr`, 14, 44);
  doc.text(`Generated: ${new Date().toLocaleDateString("en-US")}`, 140, 32);

  // Table header
  let y = 56;
  doc.setFillColor(241, 245, 249);
  doc.rect(14, y - 6, 182, 9, "F");
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text("Day", 16, y);
  doc.text("Total Hrs", 60, y);
  doc.text("Regular", 95, y);
  doc.text("Overtime", 130, y);
  doc.text("Gross Pay", 168, y);

  y += 10;
  doc.setFontSize(9);
  summary.days.forEach((d) => {
    doc.setTextColor(51, 65, 85);
    doc.text(d.day, 16, y);
    doc.text(`${d.roundedHours.toFixed(2)} (${formatHoursMinutes(d.roundedHours)})`, 60, y);
    doc.text(d.regularHours.toFixed(2), 95, y);
    doc.text(d.overtimeHours.toFixed(2), 130, y);
    doc.text(`${currencySymbol}${d.grossPay.toFixed(2)}`, 168, y);
    y += 8;
  });

  // Totals box
  y += 4;
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(0.5);
  doc.line(14, y, 196, y);
  y += 10;
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(`Total Hours: ${summary.totalHours.toFixed(2)} hrs (${formatHoursMinutes(summary.totalHours)})`, 14, y);
  doc.text(`Total Gross Pay: ${currencySymbol}${summary.grossPay.toFixed(2)}`, 130, y);

  if (!isPro) {
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("Generated with StubMint Free (stubmint.app) — Upgrade to Pro for watermark-free exports", 14, 285);
  }

  doc.save(`${(workerName || "timecard").toLowerCase().replace(/\s+/g, "-")}-stubmint.pdf`);
}
