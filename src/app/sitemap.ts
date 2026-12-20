import type { MetadataRoute } from "next";
import { STATE_PAYCHECK_DATA } from "@/data/states";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://stubmint.app";
  const staticRoutes = [
    "",
    "/timesheet-calculator",
    "/invoice-generator",
    "/paycheck",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const stateRoutes = STATE_PAYCHECK_DATA.map((st) => ({
    url: `${baseUrl}/paycheck/${st.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...stateRoutes];
}
