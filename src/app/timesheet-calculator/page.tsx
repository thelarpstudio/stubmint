import type { Metadata } from "next";
import HomePage from "../page";

export const metadata: Metadata = {
  title: "Free Time Sheet Calculator (2026) — Weekly Hours & Pay | StubMint",
  description:
    "Calculate weekly timesheet hours, lunch breaks, overtime pay, and export clean PDF or CSV timesheets instantly with StubMint.",
  alternates: {
    canonical: "/timesheet-calculator",
  },
};

export default function TimesheetPage() {
  return <HomePage />;
}
