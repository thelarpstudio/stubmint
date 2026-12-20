import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { STATE_PAYCHECK_DATA } from "@/data/states";
import { PaycheckClientPage } from "./PaycheckClientPage";

export function generateStaticParams() {
  return STATE_PAYCHECK_DATA.map((s) => ({ state: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const config = STATE_PAYCHECK_DATA.find((s) => s.slug === state);
  if (!config) return {};
  return {
    title: config.title,
    description: config.metaDescription,
    alternates: {
      canonical: `/paycheck/${config.slug}`,
    },
  };
}

export default async function StatePaycheckPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const config = STATE_PAYCHECK_DATA.find((s) => s.slug === state);
  if (!config) notFound();

  return <PaycheckClientPage stateConfig={config} />;
}
