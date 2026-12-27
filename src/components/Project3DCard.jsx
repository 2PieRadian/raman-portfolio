import React from "react";
import { ArrowUpRight } from "lucide-react";
import { sfx } from "../utils/sfx";
import "./ProjectCard.css";

export default function Project3DCard({ project, featured = false }) {
  return (
    <article
      className={`work-card work-card--${project.color} ${
        featured ? "work-card--wide" : ""
      }`}
      aria-labelledby={`project-title-${project.number}`}
    >
      <header className="work-card__header">
        <span className="work-card__index">{project.number}</span>
        <div className="work-card__meta">
          <span className="work-card__category">{project.type}</span>
          <span className="work-card__date">{project.date}</span>
        </div>
      </header>

      <div className="work-card__body">
        <div className="work-card__main">
          <h3
            id={`project-title-${project.number}`}
            className="work-card__title"
          >
            {project.name}
          </h3>
          <h4 className="work-card__headline">{project.headline}</h4>
          <p className="work-card__description">{project.description}</p>
        </div>

        <div className="work-card__aside">
          {project.howWeDidIt && (
            <div className="work-card__note">
              <span className="work-card__note-label">How I built it</span>
              <p className="work-card__note-text">{project.howWeDidIt}</p>
            </div>
          )}

          <ul className="work-card__stack" aria-label={`${project.name} tech stack`}>
            {project.stack.map((tech) => (
              <li key={tech} className="work-card__stack-item">
                {tech}
              </li>
            ))}
          </ul>

          <div className="work-card__actions">
            {project.links.map((link, linkIndex) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={`work-card__link ${
                  linkIndex === 0
                    ? "work-card__link--primary"
                    : "work-card__link--secondary"
                }`}
                onClick={() => sfx.playPop()}
                data-cursor="external"
                data-cursor-text="OPEN"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
