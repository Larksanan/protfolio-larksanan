import React from "react";
import { motion } from "framer-motion";

const STATS = [
  { id: "years", label: "Years", value: 3, max: 10 },
  { id: "projects", label: "Projects", value: 3, max: 50 },
];

const SKILLS = [
  { id: "react", label: "React", value: 92 },
  { id: "design", label: "UI Design", value: 85 },
  { id: "motion", label: "Motion", value: 78 },
  { id: "backend", label: "Backend", value: 65 },
];

const Screw = ({ className = "" }) => (
  <div
    className={`absolute w-3 h-3 rounded-full pointer-events-none ${className}`}
    style={{
      background: "radial-gradient(circle at 35% 30%, var(--brass-start) 0%, var(--brass-end) 45%, var(--brass-dark) 100%)",
      boxShadow: "0 1px 2px rgba(0,0,0,0.6), inset 0 0 1px rgba(255,255,255,0.6)",
    }}
  >
    <div
      className="absolute inset-0 m-auto w-[7px] h-[1.5px] rounded-full rotate-45"
      style={{ background: "rgba(0,0,0,0.55)" }}
    />
  </div>
);

/** A semicircular analog gauge with a needle that sweeps in on scroll. */
const Gauge = ({ label, value, max }) => {
  const pct = Math.min(value / max, 1);
  const angle = -90 + pct * 180; // -90deg (left) to +90deg (right)

  return (
    <div
      className="relative flex flex-col items-center rounded-2xl border px-6 pt-6 pb-4"
      style={{
        background: "linear-gradient(180deg, var(--panel-start) 0%, var(--panel-mid) 55%, var(--panel-strong) 100%)",
        borderColor: "var(--border-color)",
        boxShadow: "0 6px 14px var(--shadow-soft), inset 0 1px 0 var(--highlight-soft)",
      }}
    >
      <svg width="120" height="70" viewBox="0 0 120 70">
        <path
          d="M 10 65 A 50 50 0 0 1 110 65"
          fill="none"
          stroke="var(--track-bg)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M 10 65 A 50 50 0 0 1 110 65"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${pct * 157} 157`}
        />
        <motion.line
          x1="60"
          y1="65"
          x2="60"
          y2="22"
          stroke="var(--text-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ originX: "60px", originY: "65px" }}
          initial={{ rotate: -90 }}
          whileInView={{ rotate: angle }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 60, damping: 12 }}
        />
        <circle cx="60" cy="65" r="4" fill="var(--brass-end)" stroke="var(--brass-dark)" strokeWidth="1" />
      </svg>
      <span
        className="text-2xl mt-1"
        style={{ fontFamily: "'Oswald', sans-serif", color: "var(--text-primary)" }}
      >
        {value}+
      </span>
      <span
        className="font-mono text-[10px] uppercase tracking-[0.2em] mt-1"
        style={{ color: "var(--text-muted)" }}
      >
        {label}
      </span>
    </div>
  );
};

/** A vertical mixing-console fader that fills in to represent skill level. */
const Fader = ({ label, value }) => (
  <div className="flex flex-col items-center gap-3">
    <div
      className="relative w-8 h-40 rounded-full border"
      style={{ background: "var(--track-bg)", borderColor: "var(--border-color)", boxShadow: "inset 0 2px 5px rgba(0,0,0,0.5)" }}
    >
      <motion.div
        className="absolute bottom-0 left-0 right-0 rounded-full"
        style={{
          background: "linear-gradient(180deg, var(--brass-mid) 0%, var(--brass-end) 100%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4)",
        }}
        initial={{ height: 0 }}
        whileInView={{ height: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-11 h-5 rounded-md border"
        style={{
          background: "linear-gradient(180deg, var(--panel-start) 0%, var(--panel-strong) 100%)",
          borderColor: "var(--border-color)",
          boxShadow: "0 2px 4px rgba(0,0,0,0.4), inset 0 1px 0 var(--highlight-soft)",
        }}
        initial={{ bottom: "0%" }}
        whileInView={{ bottom: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
    <span className="font-mono text-[10px] uppercase tracking-[0.15em]" style={{ color: "var(--text-secondary)" }}>
      {label}
    </span>
    <span className="font-mono text-[10px]" style={{ color: "var(--accent)" }}>
      {value}%
    </span>
  </div>
);

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-6"
      style={{
        background:
          "repeating-linear-gradient(100deg, var(--bg-a) 0px, var(--bg-b) 2px, var(--bg-c) 4px), linear-gradient(180deg, var(--bg-grad-end) 0%, var(--bg-grad-start) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span
            className="inline-block px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-[0.2em] mb-4 border"
            style={{ background: "var(--paper-bg)", color: "var(--paper-text)", borderColor: "var(--border-color)", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)" }}
          >
            About
          </span>
          <h2
            className="text-3xl md:text-4xl"
            style={{
              fontFamily: "'Oswald', sans-serif",
              color: "var(--text-primary)",
              textShadow: "0 1px 0 var(--highlight-soft), 0 -1px 0 rgba(0,0,0,0.35)",
            }}
          >
            The Person Behind the Panel
          </h2>
        </div>

        <div className="grid md:grid-cols-[1fr_1fr] gap-10 items-start">
          {/* Bio, on a paper card riveted to the panel */}
          <div
            className="relative rounded-2xl border p-8"
            style={{
              background: "var(--paper-bg)",
              borderColor: "var(--border-color)",
              boxShadow: "inset 0 1px 0 var(--highlight-soft), 0 8px 18px var(--shadow-soft)",
            }}
          >
            <Screw className="top-3 left-3" />
            <Screw className="top-3 right-3" />
            <Screw className="bottom-3 left-3" />
            <Screw className="bottom-3 right-3" />

            <p className="font-mono text-sm leading-relaxed mb-4" style={{ color: "var(--paper-text)" }}>
              I'm T.Larksanan — a frontend engineer who treats interfaces like
              physical objects. Every button should feel like it has weight;
              every transition should feel earned. That instinct comes from
              years of building tools that real teams rely on daily.
            </p>
            <p className="font-mono text-sm leading-relaxed" style={{ color: "var(--paper-text)" }}>
              Outside of shipping product, I restore old radios and
              synthesizers — which is probably why my UIs keep ending up
              looking like control panels.
            </p>

            {/* Stat gauges */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {STATS.map((s) => (
                <Gauge key={s.id} {...s} />
              ))}
            </div>
          </div>

          {/* Skill faders */}
          <div
            className="relative rounded-2xl border p-8 flex flex-col"
            style={{
              background: "linear-gradient(180deg, var(--plate-dark-start) 0%, var(--plate-dark-end) 100%)",
              borderColor: "var(--border-color)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.3), 0 8px 18px var(--shadow-soft)",
            }}
          >
            <Screw className="top-3 left-3" />
            <Screw className="top-3 right-3" />
            <Screw className="bottom-3 left-3" />
            <Screw className="bottom-3 right-3" />

            <span
              className="font-mono text-[10px] uppercase tracking-[0.2em] mb-6 text-center"
              style={{ color: "var(--paper-bg)" }}
            >
              Skill Mixer
            </span>
            <div className="flex justify-center gap-8 flex-1 items-end">
              {SKILLS.map((s) => (
                <Fader key={s.id} {...s} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}