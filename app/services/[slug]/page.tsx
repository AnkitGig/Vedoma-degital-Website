import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { icons } from "@/components/ServiceIcons";
import { SERVICES, SITE } from "@/lib/site";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = SERVICES.find((s) => s.id === params.slug);
  if (!service) return {};
  return {
    title: `${service.title} in ${SITE.city}`,
    description: service.summary,
    alternates: { canonical: `/services/${service.id}` },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = SERVICES.find((s) => s.id === params.slug);
  if (!service) notFound();

  return (
    <>
      <Header />
      <main id="main">
        <section className="section" aria-labelledby="service-detail-title">
          <div className="container">
            <Link
              href="/services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontWeight: 700,
                fontSize: "14px",
                marginBottom: "24px",
              }}
            >
              <ArrowLeft size={16} /> All services
            </Link>

            <div className="about-grid">
              <div className={`service-card tone-${service.tone}`} style={{ minHeight: "300px" }}>
                <div style={{ padding: "32px" }}>
                  <div className="service-art">{icons[service.id]}</div>
                  <h2 style={{ marginTop: "16px" }}>{service.title}</h2>
                </div>
              </div>

              <div>
                <p className="eyebrow">Our Service</p>
                <h1 id="service-detail-title" className="h2 h2-md">
                  {service.title}
                </h1>
                <p className="about-text">{service.summary}</p>
                <ul className="checks" style={{ marginBottom: "28px" }}>
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <span className="check">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="btn btn-blue">
                  Enquire about {service.title} <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
