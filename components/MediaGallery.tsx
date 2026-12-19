import Image from "next/image";
import { GALLERY } from "@/lib/site";

export default function MediaGallery() {
  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="eyebrow">Media Gallery</p>
            <h2 id="gallery-title" className="h2 h2-md">
              Work &amp; studio <span className="blue">moments.</span>
            </h2>
          </div>
          <p className="gallery-sub">
            A glimpse into our creative shoots, campaign planning, and digital experiences.
          </p>
        </div>

        <ul className="gallery-grid">
          {GALLERY.map((item) => (
            <li key={item.src} className="gallery-card">
              <div className="gallery-media">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
              </div>
              <div className="gallery-meta">
                <span className="gallery-tag">{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
