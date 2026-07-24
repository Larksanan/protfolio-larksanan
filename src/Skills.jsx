import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCode, FiServer, FiDatabase, FiLayout } from "react-icons/fi";

const CATEGORIES = ["All", "Frontend", "Backend", "Tools"];

const SKILLS = [
  { id: "react", name: "React", image: "https://miro.medium.com/0*JH0MPvZbWL4hqey6", category: "Frontend", level: 90, icon: FiLayout },
  { id: "next", name: "Next.js", image: "https://images.ctfassets.net/23aumh6u8s0i/6pjUKboBuFLvCKkE3esaFA/5f2101d6d2add5c615db5e98a553fc44/nextjs.jpeg", category: "Frontend", level: 85, icon: FiLayout },
  { id: "tailwind", name: "Tailwind CSS", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6PBOS5pBIsyNV6ZNIpanWo98jBpo60_UlBTwyTorPR8O6CkRxBWEgoTc&s=10", category: "Frontend", level: 88, icon: FiLayout },
  { id: "node", name: "Node.js", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNqUXdlNdRD4FNKETa09UNjPKaAANAwpi5xQ4CWdHz7aU9BpBzp7xSQQ0Q&s=10", category: "Backend", level: 82, icon: FiServer },
  { id: "express", name: "Express", image: "https://media.licdn.com/dms/image/v2/D5612AQFjOzz-cazJVQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1720339751292?e=2147483647&v=beta&t=uETnnJpi4VICHYm9S_TwOD8hS4zIeeHRdv0o3GB2hco", category: "Backend", level: 78, icon: FiServer },
  { id: "mongo", name: "MongoDB", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhU24J9iOI3DMJZoGaDkE9IQfQGgIT_3qRy5yUxJJ0hg&s=10", category: "Backend", level: 75, icon: FiDatabase },
  { id: "firebase", name: "Firebase", image: "https://substackcdn.com/image/fetch/$s_!F8iE!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fed940c1c-701e-467e-8338-6ef8c9334db4_1280x720.webp", category: "Backend", level: 80, icon: FiDatabase },
  { id: "git", name: "Git & GitHub", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4u5WnDuaIaHQXNLdhAlNZnGAVGA4_CXDwoNp4ZPaI6ejEQi43m5s9Tdc&s=10", category: "Tools", level: 85, icon: FiCode },
];

const Screw = ({ className = "" }) => (
  <div
    className={`absolute w-3 h-3 rounded-full pointer-events-none ${className}`}
    style={{
      background: "radial-gradient(circle at 35% 30%, var(--brass-start) 0%, var(--brass-end) 45%, var(--brass-dark) 100%)",
      boxShadow: "0 1px 2px rgba(0,0,0,0.6), inset 0 0 1px rgba(255,255,255,0.6)",
    }}
  >
    <div className="absolute inset-0 m-auto w-[7px] h-[1.5px] rounded-full rotate-45" style={{ background: "rgba(0,0,0,0.55)" }} />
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

/** A row of discrete LED segments that light up to represent skill level, like an audio meter. */
const LedMeter = ({ level, segments = 10 }) => {
  const lit = Math.round((level / 100) * segments);
  return (
    <div className="flex gap-[3px]">
      {Array.from({ length: segments }).map((_, i) => {
        const isLit = i < lit;
        const isHot = i >= segments - 2; // last two segments read "hot" (red) like a peak meter
        return (
          <motion.span
            key={i}
            className="block w-[5px] h-4 rounded-[1px]"
            initial={{ opacity: 0.3 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            style={{
              background: !isLit
                ? "var(--track-bg)"
                : isHot
                ? "var(--danger)"
                : "var(--success)",
              boxShadow: isLit ? "0 0 4px 1px rgba(0,0,0,0.15)" : "inset 0 1px 2px rgba(0,0,0,0.4)",
            }}
          />
        );
      })}
    </div>
  );
};

/** A skill chip mounted on a circuit-board trace, logo socketed like an IC. */
const SkillChip = ({ skill }) => {
  const Icon = skill.icon;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="relative rounded-xl border p-4 flex items-center gap-4"
      style={{
        background: "linear-gradient(180deg, var(--plate-start) 0%, var(--plate-end) 100%)",
        borderColor: "var(--border-color)",
        boxShadow: "inset 0 1px 0 var(--highlight-soft), 0 6px 14px var(--shadow-soft)",
      }}
    >
      <Screw className="top-1.5 left-1.5 !w-2 !h-2" />
      <Screw className="top-1.5 right-1.5 !w-2 !h-2" />
      <Screw className="bottom-1.5 left-1.5 !w-2 !h-2" />
      <Screw className="bottom-1.5 right-1.5 !w-2 !h-2" />

      {/* Socketed logo chip */}
      <div
        className="relative flex-shrink-0 w-12 h-12 rounded-lg border flex items-center justify-center overflow-hidden"
        style={{
          background: "var(--input-bg)",
          borderColor: "var(--brass-dark)",
          boxShadow: "inset 0 2px 6px rgba(0,0,0,0.6)",
        }}
      >
        {skill.image ? (
          <img
            src={skill.image}
            alt={`${skill.name} logo`}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextSibling.style.display = "flex";
            }}
          />
        ) : null}
        <div
          className="absolute inset-0 items-center justify-center"
          style={{ display: skill.image ? "none" : "flex" }}
        >
          <Icon size={18} style={{ color: "var(--input-text)" }} />
        </div>
        {/* pin contacts, top and bottom */}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-1 rounded-b" style={{ background: "var(--brass-end)" }} />
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 rounded-t" style={{ background: "var(--brass-end)" }} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1 gap-2">
          <h3
            className="text-sm truncate"
            style={{ fontFamily: "'Oswald', sans-serif", color: "var(--text-primary)" }}
          >
            {skill.name}
          </h3>
          <span className="font-mono text-[10px] flex-shrink-0" style={{ color: "var(--text-muted)" }}>
            {skill.level}%
          </span>
        </div>
        <LedMeter level={skill.level} />
      </div>
    </motion.div>
  );
};

export default function SkillsAlt() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? SKILLS : SKILLS.filter((s) => s.category === filter);

  return (
    <section
      id="skills"
      className="relative py-24 px-6"
      style={{
        background:
          "repeating-linear-gradient(100deg, var(--bg-a) 0px, var(--bg-b) 2px, var(--bg-c) 4px), linear-gradient(180deg, var(--bg-grad-start) 0%, var(--bg-grad-end) 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span
            className="inline-block px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-[0.2em] mb-4 border"
            style={{ background: "var(--paper-bg)", color: "var(--paper-text)", borderColor: "var(--border-color)", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)" }}
          >
            Skills
          </span>
          <h2
            className="text-3xl md:text-4xl"
            style={{
              fontFamily: "'Oswald', sans-serif",
              color: "var(--text-primary)",
              textShadow: "0 1px 0 var(--highlight-soft), 0 -1px 0 rgba(0,0,0,0.35)",
            }}
          >
            Circuit Board
          </h2>
        </div>

        {/* Channel selector — category filter */}
        <div
          className="flex justify-center gap-2 mb-10 mx-auto w-fit p-1.5 rounded-xl border"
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

        {/* Chip grid, two columns of traces */}
        <motion.div layout className="grid sm:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <SkillChip key={skill.id} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}