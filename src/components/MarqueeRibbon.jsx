import React, { useState } from "react";
import { Pause, Play } from "lucide-react";

const domains = [
  "FULL-STACK PRODUCTS",
  "REACT NATIVE & EXPO",
  "POSTGRESQL & SUPABASE",
  "THREE.JS & WEBCODECS",
  "WEB AUDIO & CANVAS",
  "NODE.JS MICROSERVICES",
  "DOCKER & CI/CD",
  "WEBSOCKETS & WEBRTC",
];

export default function MarqueeRibbon() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`editorial-ticker ${paused ? "is-paused" : ""}`}
      aria-label="Core engineering areas"
    >
      <div className="editorial-ticker__viewport" aria-hidden="true">
        <div className="editorial-ticker__track">
          {[...domains, ...domains, ...domains].map((item, idx) => (
            <span key={idx} className="editorial-ticker__item">
              <span className="editorial-ticker__sep">/</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="editorial-ticker__toggle"
        onClick={() => setPaused((prev) => !prev)}
        aria-pressed={paused}
        aria-label={paused ? "Resume scrolling strip" : "Pause scrolling strip"}
      >
        {paused ? (
          <Play size={13} aria-hidden="true" />
        ) : (
          <Pause size={13} aria-hidden="true" />
        )}
        <span>{paused ? "Play" : "Pause"}</span>
      </button>
    </div>
  );
}
