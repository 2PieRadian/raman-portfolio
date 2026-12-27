import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, X, Terminal } from "lucide-react";
import { scrollToSection } from "./SmoothScroll";
import { fireAwwwardsConfetti } from "./InteractiveHeroCanvas";
import { sfx } from "../utils/sfx";

export default function InteractiveCommandPalette({
  isOpen,
  setIsOpen,
  onShowToast,
  musicState,
  onOpenDeck,
}) {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const inputRef = useRef(null);

  const commands = [
    {
      id: "wash-and-wow",
      category: "Projects",
      title: "Wash and Wow: On-demand laundry",
      subtitle: "Jump to React Native and microservices build",
      action: () => {
        scrollToSection("#work");
      },
    },
    {
      id: "ornify",
      category: "Projects",
      title: "Ornify: Custom gift store",
      subtitle: "Jump to Supabase and interactive gift box builder",
      action: () => {
        scrollToSection("#work");
      },
    },
    {
      id: "mindcure",
      category: "Projects",
      title: "MindCurePath: Online therapy",
      subtitle: "Jump to WebRTC video counselling platform",
      action: () => {
        scrollToSection("#work");
      },
    },
    {
      id: "noteloo",
      category: "Projects",
      title: "Noteloo: Browser piano studio",
      subtitle: "Jump to Three.js, WebCodecs, and MIDI audio studio",
      action: () => {
        scrollToSection("#work");
      },
    },
    {
      id: "cutline",
      category: "Projects",
      title: "Cutline: Browser audio editor",
      subtitle: "Jump to lossless WAV and MP3 waveform editor",
      action: () => {
        scrollToSection("#work");
      },
    },
    {
      id: "chess",
      category: "Projects",
      title: "Distributed Java Chess Engine",
      subtitle: "Jump to live multiplayer Java and WebSocket engine",
      action: () => {
        scrollToSection("#work");
      },
    },
    {
      id: "nav-experience",
      category: "Navigation",
      title: "Work experience and deployments",
      subtitle: "Jump to production milestones",
      action: () => {
        scrollToSection("#experience");
      },
    },
    {
      id: "nav-toolkit",
      category: "Navigation",
      title: "Technical toolkit and languages",
      subtitle: "Jump to skills and architecture",
      action: () => {
        scrollToSection("#toolkit");
      },
    },
    {
      id: "nav-about",
      category: "Navigation",
      title: "About Raman Bhardwaj",
      subtitle: "Jump to background and overview",
      action: () => {
        scrollToSection("#about");
      },
    },
    {
      id: "copy-email",
      category: "Contact",
      title: "Copy email address",
      subtitle: "ramanbhardwaj2005@gmail.com",
      action: () => {
        navigator.clipboard?.writeText("ramanbhardwaj2005@gmail.com");
        onShowToast("Email copied to clipboard");
        sfx.playChime();
      },
    },
    {
      id: "copy-phone",
      category: "Contact",
      title: "Copy phone number",
      subtitle: "+91 9318387705",
      action: () => {
        navigator.clipboard?.writeText("+919318387705");
        onShowToast("Phone number copied to clipboard");
        sfx.playChime();
      },
    },
    {
      id: "music-toggle",
      category: "Studio",
      title: musicState?.isPlaying
        ? "Pause portfolio soundtrack"
        : "Play portfolio soundtrack",
      subtitle: musicState?.isPlaying
        ? `Pause ${musicState?.currentTrack?.title || "soundtrack"}`
        : `Start studio deck${
            musicState?.currentTrack?.title
              ? ` (${musicState.currentTrack.title})`
              : ""
          }`,
      action: () => {
        if (!musicState?.isPlaying) {
          musicState?.togglePlay();
          onShowToast("Playing soundtrack");
        } else {
          musicState?.togglePlay();
          onShowToast("Soundtrack paused");
        }
      },
    },
    {
      id: "open-deck",
      category: "Studio",
      title: "Open studio music deck",
      subtitle: "Browse playlist and upload tracks (MP3, WAV, FLAC)",
      action: () => {
        onOpenDeck?.();
        if (!musicState?.isPlaying) musicState?.togglePlay();
      },
    },
    {
      id: "open-fullscreen-deck",
      category: "Studio",
      title: "Open fullscreen music studio",
      subtitle: "Expanded turntable deck and playlist console",
      action: () => {
        musicState?.openFullScreen?.();
        if (!musicState?.isPlaying) musicState?.togglePlay();
      },
    },
    {
      id: "toggle-sfx",
      category: "Studio",
      title: sfxEnabled ? "Mute sound effects" : "Enable sound effects",
      subtitle: "Toggle UI click sound effects",
      action: () => {
        const next = sfx.toggleSound();
        setSfxEnabled(next);
        onShowToast(next ? "Sound effects enabled" : "Sound effects muted");
      },
    },
    {
      id: "fire-confetti",
      category: "Extra",
      title: "Launch confetti",
      subtitle: "Trigger confetti burst",
      action: () => {
        fireAwwwardsConfetti(0.5, 0.4);
        onShowToast("Confetti launched");
      },
    },
  ];

  const filtered = commands.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        sfx.playSnap();
      } else if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const handleKeyDownInMenu = (e) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
      sfx.playPop();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      sfx.playPop();
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      executeCommand(filtered[selectedIndex]);
    }
  };

  const executeCommand = (cmd) => {
    sfx.playSnap();
    cmd.action();
    setIsOpen(false);
    setSearch("");
  };

  if (!isOpen) return null;

  return (
    <div className="awwwards-cmd-backdrop" onClick={() => setIsOpen(false)}>
      <div
        className="awwwards-cmd-palette"
        data-lenis-prevent="true"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
      >
        <div className="cmd-header">
          <Terminal size={18} className="cmd-header-icon" aria-hidden="true" />
          <label htmlFor="cmd-search-input" className="sr-only">
            Search commands
          </label>
          <input
            id="cmd-search-input"
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Search projects, sections, or actions..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDownInMenu}
          />
          <button
            type="button"
            className="cmd-close-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Close command palette"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="cmd-results">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching commands found.</div>
          ) : (
            filtered.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`cmd-item ${index === selectedIndex ? "selected" : ""}`}
                onClick={() => executeCommand(item)}
                onMouseEnter={() => setSelectedIndex(index)}
              >
                <div className="cmd-item-info">
                  <div className="cmd-item-title-row">
                    <span className="cmd-item-cat">{item.category}</span>
                    <strong className="cmd-item-title">{item.title}</strong>
                  </div>
                  <span className="cmd-item-sub">{item.subtitle}</span>
                </div>
                <ArrowRight size={14} className="cmd-item-arrow" aria-hidden="true" />
              </button>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <div className="cmd-key-hints">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> Navigate
            </span>
            <span>
              <kbd>↵</kbd> Select
            </span>
            <span>
              <kbd>Esc</kbd> Close
            </span>
          </div>
          <span className="cmd-brand">Command menu</span>
        </div>
      </div>
    </div>
  );
}
