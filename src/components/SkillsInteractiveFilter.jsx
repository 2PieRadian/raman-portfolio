import React, { useState } from "react";
import { sfx } from "../utils/sfx";

export default function SkillsInteractiveFilter({ skillGroups }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "Languages", label: "Languages" },
    { id: "Mobile & Frontend", label: "Mobile & Web" },
    { id: "Backend & Distributed Systems", label: "Backend" },
    { id: "Cloud, DevOps & Systems", label: "Cloud & DevOps" },
    { id: "Databases & Storage", label: "Databases" },
    { id: "AI, Speech & NLP", label: "AI & NLP" },
  ];

  const filteredGroups =
    activeCategory === "all"
      ? skillGroups
      : skillGroups.filter((g) =>
          g.title.toLowerCase().includes(activeCategory.toLowerCase())
        );

  const handleCategorySelect = (e, id) => {
    sfx.playPop();
    setActiveCategory(id);
    try {
      e.currentTarget.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    } catch (_) {}
  };

  return (
    <div className="skills-interactive-container">
      <div
        className="skills-filter-bar"
        role="group"
        aria-label="Filter toolkit by category"
      >
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`filter-pill ${activeCategory === cat.id ? "active" : ""}`}
            aria-pressed={activeCategory === cat.id}
            onClick={(e) => handleCategorySelect(e, cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {filteredGroups.map((g, idx) => {
          const itemsList = g.items.split(", ");
          const num = String(idx + 1).padStart(2, "0");
          return (
            <article
              className={`skill-card ${g.color} editorial-skill-card`}
              key={g.title}
            >
              <header className="editorial-skill-head">
                <span className="editorial-skill-num">{num}</span>
                <h3>{g.title}</h3>
              </header>

              <ul
                className="editorial-skill-list"
                aria-label={`${g.title} skills`}
              >
                {itemsList.map((item) => (
                  <li key={item} className="editorial-skill-item">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
