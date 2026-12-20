import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-SV69D0B9PG";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://stubmint.app"),
  title: "Time Card Calculator (Free 2026) — Hours, Overtime & Pay | StubMint",
  description:
    "Free online time card calculator with lunch breaks, overtime (1.5x/2x), time rounding, and 1-click PDF or invoice export. Built by StubMint.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "StubMint — Free Time Card, Paycheck & Invoice Calculator",
    description:
      "Calculate weekly work hours, overtime, US state paycheck taxes, and export client-ready PDFs in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
