import type { Metadata } from "next";
import CountryPageView from "@/components/CountryPageView";
import { getCountryBySlug, getCountryHreflangAlternates } from "@/lib/locations-data";
import { buildMetadata } from "@/lib/seo";

const country = getCountryBySlug("india")!;

export const metadata: Metadata = buildMetadata({
  title: country.seoTitle,
  description: country.metaDescription,
  path: "/india",
  keywords: [country.primaryKeyword, ...country.secondaryKeywords],
  languages: getCountryHreflangAlternates(),
});

export default function IndiaPage() {
  return <CountryPageView country={country} />;
}
