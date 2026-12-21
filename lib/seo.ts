import type { Metadata } from "next";
import { SITE } from "@/lib/site";

type MetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  languages?: Record<string, string>;
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  languages,
  noIndex = false,
}: MetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE.url.replace(/\/+$/, "")}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: normalizedPath,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type,
      locale: "en_IN",
      url: canonicalUrl,
      siteName: SITE.name,
      title: `${title} | ${SITE.name}`,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: "/images/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${title} – ${SITE.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.name}`,
      description,
      images: ["/images/og-image.jpg"],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export type BreadcrumbItem = {
  name: string;
  href: string;
};

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.href === "/" ? "" : item.href}`,
    })),
  };
}

export function buildServiceJsonLd(params: {
  name: string;
  description: string;
  path: string;
  areaServed?: string[];
}) {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    url: `${baseUrl}${params.path}`,
    provider: {
      "@id": `${SITE.url}/#organization`,
    },
    areaServed: (params.areaServed ?? ["India", "United States", "United Kingdom", "UAE", "Canada", "Australia"]).map(
      (area) => ({ "@type": "Place", name: area })
    ),
  };
}

export function buildArticleJsonLd(params: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
}) {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  const url = `${baseUrl}${params.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    datePublished: params.publishedAt,
    dateModified: params.updatedAt,
    author: {
      "@type": "Organization",
      name: params.author,
      url: baseUrl,
    },
    publisher: {
      "@id": `${SITE.url}/#organization`,
    },
    image: `${baseUrl}/images/og-image.jpg`,
  };
}

export function buildFaqJsonLd(faqs: ReadonlyArray<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
