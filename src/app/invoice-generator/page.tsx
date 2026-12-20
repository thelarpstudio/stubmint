import type { Metadata } from "next";
import { InvoiceClientPage } from "./InvoiceClientPage";

export const metadata: Metadata = {
  title: "Free Online Invoice Generator (PDF Download) | StubMint",
  description:
    "Create and download clean, professional PDF invoices online in seconds. No sign-up required. Import hours directly from your StubMint time card.",
  alternates: {
    canonical: "/invoice-generator",
  },
};

export default function InvoiceGeneratorPage() {
  return <InvoiceClientPage />;
}
