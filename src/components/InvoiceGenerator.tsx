"use client";

import { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { trackEvent } from "@/lib/analytics";
import { Download, Plus, Trash2 } from "lucide-react";

interface LineItem {
  id: string;
  description: string;
  qty: number;
  rate: number;
}

export function InvoiceGenerator() {
  const [fromName, setFromName] = useState("");
  const [toName, setToName] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("INV-2026-001");
  const [dueDate, setDueDate] = useState("Net 15");
  const [taxRate, setTaxRate] = useState(0);
  const [notes, setNotes] = useState("Thank you for your business!");
  const [items, setItems] = useState<LineItem[]>([
    { id: "1", description: "Weekly Consulting / Contract Hours", qty: 40, rate: 25 },
  ]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hours = Number(params.get("hours"));
    const rate = Number(params.get("rate"));
    const from = params.get("from");
    const to = params.get("to");
    if (from) setFromName(from);
    if (to) setToName(to);
    if (hours > 0 && rate >= 0) {
      setItems([
        {
          id: "1",
          description: "Billable Hours (Imported from StubMint Time Card)",
          qty: hours,
          rate,
        },
      ]);
    }
  }, []);

  const subtotal = items.reduce((acc, i) => acc + i.qty * i.rate, 0);
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), description: "Service Item", qty: 1, rate: 50 },
    ]);
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateItem = (id: string, patch: Partial<LineItem>) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  };

  const handleDownloadPDF = () => {
    trackEvent("export_pdf", { tool: "invoice" });
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(15, 23, 42);
    doc.text("INVOICE", 14, 24);

    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Invoice #: ${invoiceNumber}`, 140, 20);
    doc.text(`Date: ${new Date().toLocaleDateString("en-US")}`, 140, 26);
    doc.text(`Terms: ${dueDate}`, 140, 32);

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(11);
    doc.text("From:", 14, 42);
    doc.setFontSize(10);
    doc.text(fromName || "Your Name / Studio", 14, 48);

    doc.setFontSize(11);
    doc.text("Bill To:", 110, 42);
    doc.setFontSize(10);
    doc.text(toName || "Client Company", 110, 48);

    let y = 66;
    doc.setFillColor(241, 245, 249);
    doc.rect(14, y - 6, 182, 9, "F");
    doc.setFontSize(9);
    doc.text("Description", 16, y);
    doc.text("Qty/Hrs", 115, y);
    doc.text("Rate", 142, y);
    doc.text("Amount", 172, y);

    y += 10;
    items.forEach((item) => {
      doc.setTextColor(51, 65, 85);
      doc.text(item.description.slice(0, 50), 16, y);
      doc.text(item.qty.toString(), 115, y);
      doc.text(`$${item.rate.toFixed(2)}`, 142, y);
      doc.text(`$${(item.qty * item.rate).toFixed(2)}`, 172, y);
      y += 8;
    });

    y += 6;
    doc.setDrawColor(203, 213, 225);
    doc.line(120, y, 196, y);
    y += 8;
    doc.text(`Subtotal: $${subtotal.toFixed(2)}`, 140, y);
    if (taxRate > 0) {
      y += 7;
      doc.text(`Tax (${taxRate}%): $${taxAmount.toFixed(2)}`, 140, y);
    }
    y += 9;
    doc.setFontSize(13);
    doc.setTextColor(5, 150, 105);
    doc.text(`Total Due: $${total.toFixed(2)}`, 140, y);

    if (notes) {
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(`Notes: ${notes}`, 14, y + 20);
    }

    doc.save(`${invoiceNumber.toLowerCase()}-stubmint.pdf`);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            From (Your Name / Business)
          </label>
          <input
            type="text"
            placeholder="e.g. Alex Rivera"
            value={fromName}
            onChange={(e) => setFromName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Bill To (Client)
          </label>
          <input
            type="text"
            placeholder="e.g. Acme Corp"
            value={toName}
            onChange={(e) => setToName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Invoice #
          </label>
          <input
            type="text"
            value={invoiceNumber}
            onChange={(e) => setInvoiceNumber(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">
            Payment Terms
          </label>
          <input
            type="text"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Line Items */}
      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <div key={item.id} className="grid items-center gap-2 sm:grid-cols-12">
            <input
              type="text"
              value={item.description}
              onChange={(e) => updateItem(item.id, { description: e.target.value })}
              placeholder="Item description"
              className="sm:col-span-6 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
            />
            <input
              type="number"
              min={0}
              step={0.25}
              value={item.qty}
              onChange={(e) => updateItem(item.id, { qty: Number(e.target.value) || 0 })}
              className="sm:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
            />
            <input
              type="number"
              min={0}
              step={0.5}
              value={item.rate}
              onChange={(e) => updateItem(item.id, { rate: Number(e.target.value) || 0 })}
              className="sm:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
            />
            <div className="sm:col-span-2 flex items-center justify-between pl-2">
              <span className="font-mono text-sm font-semibold text-slate-800">
                ${(item.qty * item.rate).toFixed(2)}
              </span>
              <button
                onClick={() => removeItem(item.id)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 cursor-pointer"
                aria-label="Remove line item"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}

        <button
          onClick={addItem}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Line Item
        </button>
      </div>

      {/* Bottom Total & Export */}
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-5">
        <div className="w-full max-w-sm space-y-2">
          <div className="flex items-center gap-3">
            <label className="text-xs font-semibold text-slate-600">Tax (%)</label>
            <input
              type="number"
              min={0}
              max={50}
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value) || 0)}
              className="w-20 rounded-lg border border-slate-200 px-2.5 py-1 text-sm"
            />
          </div>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Payment instructions or notes..."
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="text-right">
          <div className="text-xs text-slate-500">Total Amount Due</div>
          <div className="text-3xl font-extrabold font-mono text-slate-900">
            ${total.toFixed(2)}
          </div>
          <button
            onClick={handleDownloadPDF}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download Invoice PDF
          </button>
        </div>
      </div>
    </div>
  );
}
