import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { sfx } from "../utils/sfx";

export function fireAwwwardsConfetti(originX = 0.5, originY = 0.5) {
  sfx.playChime();
  const count = 90;
  const defaults = {
    origin: { x: originX, y: originY },
    colors: ["#e4ff62", "#ff705f", "#d9c4fa", "#211b2d", "#ffffff"],
    shapes: ["square", "circle"],
    scalar: 1.15,
  };

  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.6),
    spread: 60,
    startVelocity: 45,
  });
  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.4),
    spread: 100,
    startVelocity: 35,
    decay: 0.92,
  });
}

// Live Indian Standard Time Ticker with tabular numerals so digits never jitter
export function LiveTimeTicker() {
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      setIstTime(formatter.format(new Date()));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-live-time-ticker">
      <span className="live-time-label">Ghaziabad, IN</span>
      <span className="live-time-sep" aria-hidden="true">/</span>
      <span className="live-time-val">{istTime || "IST"}</span>
    </div>
  );
}

export default function InteractiveHeroCanvas() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000, radius: 130 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrameId = null;
    let isVisible = true;
    let particles = [];
    const glyphs = ["+", "·", "×"];

    const initParticles = (width, height) => {
      particles = [];
      const particleCount = Math.min(28, Math.max(12, Math.floor((width * height) / 42000)));
      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          glyph: glyphs[i % glyphs.length],
          size: Math.random() * 4 + 10,
          color: "rgba(33, 27, 45, 0.16)",
        });
      }
    };

    const drawFrame = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          p.originX += p.vx;
          p.originY += p.vy;

          if (p.originX < 0 || p.originX > rect.width) p.vx *= -1;
          if (p.originY < 0 || p.originY > rect.height) p.vy *= -1;

          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            p.x -= Math.cos(angle) * force * 8;
            p.y -= Math.sin(angle) * force * 8;
          } else {
            p.x += (p.originX - p.x) * 0.05;
            p.y += (p.originY - p.y) * 0.05;
          }
        }

        ctx.fillStyle = p.color;
        ctx.font = `500 ${p.size}px "DM Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.glyph, p.x, p.y);
      }
    };

    const handleResize = () => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(rect.width, rect.height);
      if (reducedMotion) drawFrame();
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    if (!reducedMotion && canvas.parentElement) {
      canvas.parentElement.addEventListener("mousemove", handleMouseMove, { passive: true });
      canvas.parentElement.addEventListener("mouseleave", handleMouseLeave);
    }

    handleResize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    if (!reducedMotion) {
      const render = () => {
        if (isVisible) drawFrame();
        animationFrameId = requestAnimationFrame(render);
      };
      render();
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      if (canvas.parentElement) {
        canvas.parentElement.removeEventListener("mousemove", handleMouseMove);
        canvas.parentElement.removeEventListener("mouseleave", handleMouseLeave);
      }
      observer.disconnect();
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="hero-interactive-canvas-wrap" ref={containerRef} aria-hidden="true">
      <canvas ref={canvasRef} className="hero-interactive-canvas" />
    </div>
  );
}
