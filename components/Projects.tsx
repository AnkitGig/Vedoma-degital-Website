import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/lib/site";

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">Our Work</p>
            <h2 id="projects-title" className="h2 h2-md">
              Selected live websites &amp; <span className="blue">client work.</span>
            </h2>
          </div>
          <Link href="/case-studies" className="project-link">
            View detailed project breakdowns <ArrowUpRight size={15} />
          </Link>
        </div>

        <ul className="projects-grid projects-grid-3">
          {PROJECTS.map((project) => (
            <li key={project.id} className="project-card">
              <div className="cs-preview-bar" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="project-media">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="project-metric">{project.metric}</span>
              </div>
              <div className="project-body">
                <div className="project-top">
                  <span className="gallery-tag">{project.category}</span>
                  <span className="project-client">{project.client}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "18px" }}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    style={{ marginTop: 0 }}
                  >
                    Visit live website <ExternalLink size={14} />
                  </a>
                  <Link href="/contact" className="project-link" style={{ marginTop: 0 }}>
                    Discuss a similar project <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
