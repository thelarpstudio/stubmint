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

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: `${config.name} (${config.abbr}) Paycheck & Payroll Calculator`,
        url: `https://stubmint.app/paycheck/${config.slug}`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description: config.metaDescription,
      },
      {
        "@type": "FAQPage",
        mainEntity: config.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PaycheckClientPage stateConfig={config} />
    </>
  );
}
