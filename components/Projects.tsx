import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/site";

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">Our Work</p>
            <h2 id="projects-title" className="h2 h2-md">
              Selected projects &amp; <span className="blue">results.</span>
            </h2>
          </div>
          <p className="gallery-sub">
            Campaigns, websites, and growth systems built for ambitious brands.
          </p>
        </div>

        <ul className="projects-grid">
          {PROJECTS.map((project) => (
            <li key={project.id} className="project-card">
              <div className="project-media">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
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
                <Link href="/contact" className="project-link">
                  Discuss a similar project <ArrowUpRight size={15} />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
