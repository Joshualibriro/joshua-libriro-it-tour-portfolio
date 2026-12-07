"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Globe, RotateCw, Smartphone, SquareTerminal } from "lucide-react";
import MatrixBurst from "@/components/ui/MatrixBurst/MatrixBurst";

// ASCII only: the display font (VT323) is monospaced, so the scrambled title
// keeps the width of the real one and nothing shifts while it decodes.
const NOISE = "01ABCDEFGHJKLMNPQRSTUVWXYZ#$%&*+=<>?";
const DECODE_MS = 650;
const LOAD_MS = 1400; // how long a tab shows its "loading" spinner

const iconFor = (type) =>
  /mobile|android/i.test(type) ? Smartphone : /personal/i.test(type) ? SquareTerminal : Globe;

// The Projects section as a browser window: one tab per project, like Chrome.
// Opening a tab "loads" it through the Matrix: rain runs behind the page,
// the title decodes and the content resolves in. Reduced motion: a plain fade.
export default function ProjectTabs({ projects }) {
  const [index, setIndex] = useState(0);
  const [visit, setVisit] = useState(0); // bumps on every tab load, replays the effect
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState(projects[0].title);
  const stripRef = useRef(null);
  const tabRefs = useRef([]);
  const decodeRef = useRef(0);
  const loadTimer = useRef(0);
  const reduceMotion = useRef(false);

  const project = projects[index];
  const Icon = iconFor(project.type);

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => {
      cancelAnimationFrame(decodeRef.current);
      clearTimeout(loadTimer.current);
    };
  }, []);

  const decode = useCallback((target) => {
    cancelAnimationFrame(decodeRef.current);
    let start = 0;
    const step = (t) => {
      if (!start) start = t;
      const resolved = Math.floor(((t - start) / DECODE_MS) * target.length);
      if (resolved >= target.length) return setTitle(target);
      setTitle(
        Array.from(target, (ch, i) =>
          i < resolved || ch === " " ? ch : NOISE[Math.floor(Math.random() * NOISE.length)]
        ).join("")
      );
      decodeRef.current = requestAnimationFrame(step);
    };
    decodeRef.current = requestAnimationFrame(step);
  }, []);

  const open = useCallback(
    (next) => {
      setIndex(next);
      setVisit((v) => v + 1);
      clearTimeout(loadTimer.current);
      if (reduceMotion.current) {
        setTitle(projects[next].title);
        return;
      }
      setLoading(true);
      loadTimer.current = setTimeout(() => setLoading(false), LOAD_MS);
      decode(projects[next].title);
    },
    [projects, decode]
  );

  // Keep the selected tab in view when the strip scrolls (narrow screens),
  // without moving the page itself.
  useEffect(() => {
    const strip = stripRef.current;
    const tab = tabRefs.current[index];
    if (!strip || !tab) return;
    const left = tab.offsetLeft - 12;
    const right = tab.offsetLeft + tab.offsetWidth + 12 - strip.clientWidth;
    if (strip.scrollLeft > left) strip.scrollTo({ left, behavior: "smooth" });
    else if (strip.scrollLeft < right) strip.scrollTo({ left: right, behavior: "smooth" });
  }, [index]);

  // Which way the strip can still scroll; drives the arrow buttons and edge fades.
  const [scroll, setScroll] = useState({ left: false, right: false });
  const updateScroll = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const max = strip.scrollWidth - strip.clientWidth;
    setScroll({ left: strip.scrollLeft > 2, right: strip.scrollLeft < max - 2 });
  }, []);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    updateScroll();
    const observer = new ResizeObserver(updateScroll);
    observer.observe(strip);
    return () => observer.disconnect();
  }, [updateScroll]);

  const scrollTabs = (direction) => {
    const strip = stripRef.current;
    strip?.scrollBy({ left: direction * strip.clientWidth * 0.7, behavior: "smooth" });
  };

  // Drag the strip sideways with the mouse (touch screens already swipe).
  // A drag must not count as a click on the tab it started on.
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });
  const onStripPointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const strip = stripRef.current;
    drag.current = { active: true, moved: false, x: event.clientX, left: strip.scrollLeft };
    const move = (e) => {
      const dx = e.clientX - drag.current.x;
      if (!drag.current.moved && Math.abs(dx) < 5) return;
      drag.current.moved = true;
      strip.classList.add("is-dragging");
      strip.scrollLeft = drag.current.left - dx;
    };
    const up = () => {
      drag.current.active = false;
      strip.classList.remove("is-dragging");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const onStripClickCapture = (event) => {
    if (!drag.current.moved) return;
    drag.current.moved = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const go = (next) => {
    const i = (next + projects.length) % projects.length;
    open(i);
    tabRefs.current[i]?.focus();
  };

  const onTabKey = (event) => {
    const keys = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: projects.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    go(keys[event.key]);
  };

  return (
    <div className="border border-term-green/30 bg-term-void box-glow">
      {/* Tab strip, with scroll arrows at each end when the tabs overflow */}
      <div className="flex items-end">
        {(scroll.left || scroll.right) && (
          <StripArrow label="Scroll tabs left" disabled={!scroll.left} onClick={() => scrollTabs(-1)}>
            <ChevronLeft size={16} />
          </StripArrow>
        )}
        <div
          ref={stripRef}
          role="tablist"
          aria-label="Projects"
          onKeyDown={onTabKey}
          onScroll={updateScroll}
          onPointerDown={onStripPointerDown}
          onClickCapture={onStripClickCapture}
          data-fade-left={scroll.left || undefined}
          data-fade-right={scroll.right || undefined}
          className="chrome-strip flex-1 min-w-0 flex items-end gap-0 overflow-x-auto px-3 pt-2"
        >
          {projects.map((p, i) => {
            const selected = i === index;
            const TabIcon = iconFor(p.type);
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`project-tab-${p.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="project-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => open(i)}
                className={`chrome-tab group flex-none flex items-center gap-2 w-40 sm:w-48 h-9 px-3 text-left text-xs transition-colors ${
                  selected ? "text-term-green" : "text-term-dim hover:text-term-glow"
                }`}
              >
                {selected && loading ? (
                  <span className="tab-spinner shrink-0" aria-hidden="true" />
                ) : (
                  <TabIcon size={14} className="shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">{p.title}</span>
              </button>
            );
          })}
        </div>
        {(scroll.left || scroll.right) && (
          <StripArrow label="Scroll tabs right" disabled={!scroll.right} onClick={() => scrollTabs(1)}>
            <ChevronRight size={16} />
          </StripArrow>
        )}
      </div>

      {/* Toolbar + page */}
      <div className="bg-term-panel">
        <div className="flex items-center gap-1 px-3 py-2 border-b border-term-line">
          <ToolbarButton label="Previous project" onClick={() => go(index - 1)}>
            <ArrowLeft size={16} />
          </ToolbarButton>
          <ToolbarButton label="Next project" onClick={() => go(index + 1)}>
            <ArrowRight size={16} />
          </ToolbarButton>
          <ToolbarButton label="Replay" onClick={() => open(index)}>
            <RotateCw size={15} className={loading ? "animate-spin [animation-duration:0.8s]" : ""} />
          </ToolbarButton>
          <div className="ml-1 flex flex-1 min-w-0 items-center gap-2 h-8 px-3 rounded-full bg-term-void border border-term-line text-xs">
            <Icon size={13} className="shrink-0 text-term-green" aria-hidden="true" />
            <span className="truncate text-term-glow/80">
              <span className="text-term-dim">~/projects/</span>
              {project.id}
            </span>
            <span className="ml-auto hidden sm:inline shrink-0 text-term-dim">{project.type}</span>
          </div>
        </div>

        <div
          id="project-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${project.id}`}
          className="relative overflow-hidden"
        >
          {visit > 0 && !reduceMotion.current && <MatrixBurst key={visit} duration={LOAD_MS} />}
          <div key={visit} className="relative space-y-4 p-5 sm:p-7 matrix-resolve">
            <div>
              <h3
                aria-label={project.title}
                className="font-display text-3xl sm:text-4xl leading-none text-term-green text-glow"
              >
                <span aria-hidden="true">{title}</span>
              </h3>
              <p className="text-xs text-term-dim mt-2">
                {project.type}
                {project.period && <> · {project.period}</>}
              </p>
            </div>

            <p className="text-sm text-term-glow/80 leading-relaxed max-w-[75ch]">{project.description}</p>

            {project.contributions?.length > 0 && (
              <div>
                <h4 className="text-term-amber text-sm mb-2">Key Contributions</h4>
                <ul className="space-y-1.5 text-sm text-term-glow/80 max-w-[75ch]">
                  {project.contributions.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-term-green shrink-0" aria-hidden="true">
                        ▸
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-term-line">
              <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                {project.technologies.map((tech) => (
                  <li key={tech} className="text-xs text-term-green border border-term-green/40 px-2 py-0.5">
                    {tech}
                  </li>
                ))}
              </ul>
              {project.links?.length > 0 && (
                <div className="flex flex-wrap gap-4">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-term-green hover:underline"
                    >
                      {link.label} &gt;
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Chrome-style arrow at one end of the tab strip. Mouse and touch users have
// the arrows; keyboard users move between tabs with the arrow keys instead.
function StripArrow({ label, disabled, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      tabIndex={-1}
      disabled={disabled}
      onClick={onClick}
      className="grid place-items-center w-8 h-8 mb-0.5 mx-1 shrink-0 rounded-full text-term-dim hover:text-term-green hover:bg-term-green/10 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-term-dim transition-colors"
    >
      {children}
    </button>
  );
}

function ToolbarButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid place-items-center w-8 h-8 shrink-0 rounded-full text-term-dim hover:text-term-green hover:bg-term-green/10 transition-colors"
    >
      {children}
    </button>
  );
}
