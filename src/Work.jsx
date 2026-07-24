import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import project1 from './assets/project1.png';
import project2 from './assets/project2.png';
import project3 from './assets/project3.png';
import project4 from './assets/procject4.png';

const CATEGORIES = ["All", "Web", "Mobile", "Design"];

const PROJECTS = [
  {
    id: "e-MedCare Hub System",
    title: "e-MedCare Hub System",
    category: "Web",
    status: "Live",
    tags: ["React", "Node"],
    image: project1,
    live: "https://www.jebarsanthatcroos.xyz/",
    repo: "https://github.com/Larksanan/mine-project",
  },
  {
    id: "e-MedCare Hub System poster-app",
    title: "e-MedCare Hub System poster-app",
    category: "Web",
    status: "Live",
    tags: ["React Native"],
    image: project2,
    live: "https://poster-app-ten.vercel.app/",
    repo: "https://github.com/Larksanan/poster-app",
  },
  {
    id: "EasyNotes",
    title: "EasyNotes",
    category: "Mobile",
    status: "Live",
    tags: ["Kotlin", "Android Studio", "Room Database"],
    image: project3,
    live: "https://play.google.com/store/apps/details?id=com.larksanan.easynotes",
    repo: "https://github.com/Larksanan/EasyNotes",
  },
  {
    id: "forma",
    title: "Forma Design System",
    category: "Design",
    status: "Archived",
    tags: ["Figma", "Tokens"],
    image: project4,
    live: "https://www.figma.com/design/KF1Za400IBYkOodFs5tXC8/min-project?t=KRbWD3p9C6qiD80M-0",
    repo: "#",
  },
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

const raised = {
  background: "linear-gradient(180deg, var(--panel-start) 0%, var(--panel-mid) 55%, var(--panel-strong) 100%)",
  boxShadow:
    "0 3px 0 rgba(0,0,0,0.25), 0 6px 10px var(--shadow-soft), inset 0 1px 0 var(--highlight-soft), inset 0 -2px 3px rgba(0,0,0,0.08)",
};

const pressed = {
  background: "linear-gradient(180deg, var(--panel-strong) 0%, var(--panel-mid) 100%)",
  boxShadow: "inset 0 2px 5px rgba(0,0,0,0.45), inset 0 -1px 0 var(--highlight-soft)",
};

const ProjectPlate = ({ project }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.25 }}
    className="relative rounded-2xl border p-6"
    style={{
      background: "linear-gradient(180deg, var(--plate-start) 0%, var(--plate-end) 100%)",
      borderColor: "var(--border-color)",
      boxShadow: "inset 0 1px 0 var(--highlight-soft), 0 10px 20px var(--shadow-soft)",
    }}
  >
    <Screw className="top-2 left-2" />
    <Screw className="top-2 right-2" />
    <Screw className="bottom-2 left-2" />
    <Screw className="bottom-2 right-2" />

    {/* Brass-framed screenshot window */}
    <div
      className="rounded-lg p-1.5 mb-5"
      style={{
        background: "linear-gradient(180deg, var(--brass-mid) 0%, var(--brass-end) 100%)",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
      }}
    >
      <div
        className="rounded-md overflow-hidden border-2"
        style={{ borderColor: "var(--brass-dark)", boxShadow: "inset 0 3px 8px rgba(0,0,0,0.55)" }}
      >
        <img src={project.image} alt={project.title} className="w-full h-56 object-cover" />
      </div>
    </div>

    <div className="flex items-center justify-between mb-3 gap-2">
      <h3
        className="text-xl"
        style={{
          fontFamily: "'Oswald', sans-serif",
          color: "var(--text-primary)",
          textShadow: "0 1px 0 var(--highlight-soft)",
        }}
      >
        {project.title}
      </h3>
      <span
        className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.15em] flex-shrink-0"
        style={{ color: "var(--text-secondary)" }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background: project.status === "Live" ? "var(--success)" : "var(--text-muted)",
            boxShadow: project.status === "Live" ? "0 0 5px 2px rgba(95,217,122,0.5)" : "none",
          }}
        />
        {project.status}
      </span>
    </div>

    <div className="flex flex-wrap gap-1.5 mb-5">
      {project.tags.map((tag) => (
        <span
          key={tag}
          className="px-2.5 py-1 rounded font-mono text-[10px] uppercase tracking-[0.1em] border"
          style={{ background: "var(--paper-bg)", color: "var(--paper-text)", borderColor: "var(--border-color)" }}
        >
          {tag}
        </span>
      ))}
    </div>

    <div className="flex gap-2">
      <motion.a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg font-mono text-[11px] uppercase tracking-[0.1em]"
        style={{ ...raised, color: "var(--text-primary)" }}
        whileHover={{ y: -1 }}
        whileTap={pressed}
      >
        <FiExternalLink size={13} /> View
      </motion.a>
      <motion.a
        href={project.repo}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center w-10 rounded-lg"
        style={{ ...raised, color: "var(--text-primary)" }}
        whileHover={{ y: -1 }}
        whileTap={pressed}
        aria-label="Repository"
      >
        <FiGithub size={14} />
      </motion.a>
    </div>
  </motion.div>
);

export default function Work() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      className="relative py-24 px-6"
      style={{
        background:
          "repeating-linear-gradient(100deg, var(--bg-a) 0px, var(--bg-b) 2px, var(--bg-c) 4px), linear-gradient(180deg, var(--bg-grad-start) 0%, var(--bg-grad-end) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span
            className="inline-block px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-[0.2em] mb-4 border"
            style={{ background: "var(--paper-bg)", color: "var(--paper-text)", borderColor: "var(--border-color)", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)" }}
          >
            Work
          </span>
          <h2
            className="text-3xl md:text-4xl"
            style={{
              fontFamily: "'Oswald', sans-serif",
              color: "var(--text-primary)",
              textShadow: "0 1px 0 var(--highlight-soft), 0 -1px 0 rgba(0,0,0,0.35)",
            }}
          >
            Selected Projects
          </h2>
        </div>

        {/* Channel selector — category filter */}
        <div
          className="flex justify-center gap-2 mb-12 mx-auto w-fit p-1.5 rounded-xl border"
          style={{
            background: "linear-gradient(180deg, var(--plate-dark-start) 0%, var(--plate-dark-end) 100%)",
            borderColor: "var(--border-color)",
            boxShadow: "inset 0 2px 5px rgba(0,0,0,0.4)",
          }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = filter === cat;
            return (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                className="px-4 py-1.5 rounded-lg font-mono text-[10px] uppercase tracking-[0.12em]"
                style={{ ...(isActive ? pressed : raised), color: "var(--text-primary)" }}
                whileTap={{ scale: 0.96 }}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        {/* Project grid — 2 columns on larger screens for bigger cards */}
        <motion.div layout className="grid sm:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectPlate key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}