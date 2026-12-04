import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { featuredProjects, moreVisuals } from "../data/projects";
import "./Projects.css";

const FILTERS = ["All", "Completed", "Ongoing"];

function Lightbox({ project, index, onClose, onChange }) {
  const total = project.images.length;
  const go = useCallback((step) => onChange((index + step + total) % total), [index, total, onChange]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [go, onClose]);

  const image = project.images[index];
  return (
    <div className="pj-lightbox" role="dialog" aria-modal="true" aria-label={`${project.title} gallery`} onClick={onClose}>
      <button type="button" className="pj-lb-close" onClick={onClose} aria-label="Close gallery"><X size={22} /></button>
      {total > 1 && <button type="button" className="pj-lb-nav pj-lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous image"><ChevronLeft size={26} /></button>}
      <figure className="pj-lb-figure" onClick={(e) => e.stopPropagation()}>
        <img src={image.src} alt={image.caption} />
        <figcaption>{image.caption} <span>{index + 1} / {total}</span></figcaption>
      </figure>
      {total > 1 && <button type="button" className="pj-lb-nav pj-lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next image"><ChevronRight size={26} /></button>}
    </div>
  );
}

function ProjectShowcase({ project, reverse, onOpen }) {
  const [cover, ...rest] = project.images;
  const ongoing = project.status === "Ongoing";
  return (
    <article className={`pj-showcase ${reverse ? "pj-reverse" : ""}`} id={project.id}>
      <div className="pj-showcase-top">
        <button type="button" className="pj-cover" onClick={() => onOpen(project, 0)} aria-label={`View ${project.title} photos`}>
          <img src={cover.src} alt={cover.caption} loading="lazy" />
          <span className={`pj-status ${ongoing ? "is-ongoing" : "is-done"}`}><i />{project.status}</span>
        </button>
        <div className="pj-info">
          <span className="pj-type">{project.type}</span>
          <h2>{project.title}</h2>
          <p className="pj-location"><MapPin size={16} /> {project.location}</p>
          <p className="pj-summary">{project.summary}</p>
          <ul className="pj-highlights">
            {project.highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
      {rest.length > 0 && (
        <div className="pj-gallery">
          {rest.map((img, i) => (
            <button type="button" key={img.src} className="pj-thumb" onClick={() => onOpen(project, i + 1)} aria-label={`Open: ${img.caption}`}>
              <img src={img.src} alt={img.caption} loading="lazy" />
              <span>{img.caption}</span>
            </button>
          ))}
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const shown = featuredProjects.filter((p) => filter === "All" || p.status === filter);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const changeImage = useCallback((index) => setLightbox((prev) => ({ ...prev, index })), []);
  const ongoingCount = featuredProjects.filter((p) => p.status === "Ongoing").length;

  return (
    <main className="projects-container">
      <section className="pj-hero">
        <span className="projects-eyebrow">SELECTED PROJECTS</span>
        <h1>WORK<br />IN FOCUS</h1>
        <p>Real sites, real progress. Browse our renovation and construction projects, from first foundation to final finish.</p>
        <div className="pj-stats">
          <div><strong>{featuredProjects.length}</strong><span>Featured projects</span></div>
          <div><strong>{featuredProjects.length - ongoingCount}</strong><span>Completed</span></div>
          <div><strong>{ongoingCount}</strong><span>Ongoing</span></div>
        </div>
      </section>

      <div className="pj-filters" role="tablist" aria-label="Filter projects by status">
        {FILTERS.map((name) => (
          <button key={name} type="button" role="tab" aria-selected={filter === name} className={`project-filter ${filter === name ? "active" : ""}`} onClick={() => setFilter(name)}>
            {name === "All" ? "All Projects" : name}
          </button>
        ))}
      </div>

      <div className="pj-list">
        {shown.map((project, i) => (
          <ProjectShowcase key={project.id} project={project} reverse={i % 2 === 1} onOpen={(p, index) => setLightbox({ project: p, index })} />
        ))}
        {shown.length === 0 && <p className="pj-empty">No {filter.toLowerCase()} projects to show yet.</p>}
      </div>

      {filter === "All" && (
        <section className="pj-more">
          <h3>More Project Visuals</h3>
          <div className="pj-more-grid">
            {moreVisuals.map((v) => (
              <div className="pj-more-card" key={v.title}>
                <img src={v.image} alt={v.title} loading="lazy" />
                <div><strong>{v.title}</strong><span>{v.category}</span></div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="pj-cta">
        <div>
          <h2>Have a project in mind?</h2>
          <p>Tell us about your build or renovation and we will take it from there.</p>
        </div>
        <Link to="/contact" className="pj-cta-btn">Discuss a project <ArrowRight size={18} /></Link>
      </section>

      {lightbox && <Lightbox project={lightbox.project} index={lightbox.index} onClose={closeLightbox} onChange={changeImage} />}
    </main>
  );
}

