import type { Metadata } from "next";
import CountryPageView from "@/components/CountryPageView";
import { getCountryBySlug, getCountryHreflangAlternates } from "@/lib/locations-data";
import { buildMetadata } from "@/lib/seo";

const country = getCountryBySlug("uk")!;

export const metadata: Metadata = buildMetadata({
  title: country.seoTitle,
  description: country.metaDescription,
  path: "/uk",
  keywords: [country.primaryKeyword, ...country.secondaryKeywords],
  languages: getCountryHreflangAlternates(),
});

export default function UkPage() {
  return <CountryPageView country={country} />;
}
