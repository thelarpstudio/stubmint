import type { Metadata } from "next";
import { TimesheetClientPage } from "./TimesheetClientPage";

export const metadata: Metadata = {
  title: "Free Weekly Timesheet Calculator (CSV & PDF Export) | StubMint",
  description:
    "Calculate weekly timesheet hours, lunch breaks, overtime pay, and export clean CSV or PDF timesheets instantly with StubMint.",
  alternates: {
    canonical: "/timesheet-calculator",
  },
};

export default function TimesheetPage() {
  return <TimesheetClientPage />;
}
