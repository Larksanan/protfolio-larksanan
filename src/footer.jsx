import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiFacebook, FiMail, FiPhone, FiArrowUp } from "react-icons/fi";
import { socials } from "./config/socials";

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

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

// Maps config keys -> icons (config only carries key/label/url, not icons)
const SOCIAL_ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  facebook: FiFacebook,
  email: FiMail,
  phone: FiPhone,
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative py-14 px-6"
      style={{
        background:
          "repeating-linear-gradient(100deg, var(--bg-a) 0px, var(--bg-b) 2px, var(--bg-c) 4px), linear-gradient(180deg, var(--bg-grad-end) 0%, var(--bg-grad-start) 100%)",
      }}
    >
      <div
        className="relative max-w-6xl mx-auto rounded-2xl border px-6 py-8"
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

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand plate */}
          <div className="flex items-center gap-2">
            <span
              className="px-2.5 py-1 rounded font-mono text-[10px] uppercase tracking-[0.15em] border"
              style={{ background: "var(--paper-bg)", color: "var(--paper-text)", borderColor: "var(--border-color)", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)" }}
            >
              JSC
            </span>
            <span
              className="text-sm"
              style={{
                fontFamily: "'Oswald', sans-serif",
                color: "var(--text-primary)",
                textShadow: "0 1px 0 var(--highlight-soft)",
              }}
            >
              T.Larksanan
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-5">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-[10px] uppercase tracking-[0.15em] transition-opacity hover:opacity-70"
                style={{ color: "var(--text-secondary)" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials (from config) + back-to-top */}
          <div className="flex items-center gap-2.5">
            {socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.key] || FiMail;
              return (
                <motion.a
                  key={s.key}
                  href={s.url}
                  target={s.key === "email" || s.key === "phone" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex items-center justify-center w-9 h-9 rounded-full border"
                  style={{ ...raised, borderColor: "var(--border-color)" }}
                  whileHover={{ y: -2 }}
                  whileTap={pressed}
                >
                  <Icon size={13} style={{ color: "var(--text-primary)" }} />
                </motion.a>
              );
            })}
            <motion.button
              onClick={scrollTop}
              aria-label="Back to top"
              className="flex items-center justify-center w-9 h-9 rounded-full border"
              style={{ ...raised, borderColor: "var(--border-color)" }}
              whileHover={{ y: -2 }}
              whileTap={pressed}
            >
              <FiArrowUp size={13} style={{ color: "var(--text-primary)" }} />
            </motion.button>
          </div>
        </div>

        {/* Divider rivet line */}
        <div className="my-6 h-px" style={{ background: "var(--border-color)" }} />

        <p
          className="text-center font-mono text-[9px] uppercase tracking-[0.15em]"
          style={{ color: "var(--text-muted)" }}
        >
          © {year} Developed and Designed by{" "}
          <motion.a
            href="mailto:gwu-hict-2021-42@gwu.ac.lk"
            whileHover={{ color: "var(--accent)" }}
            className="font-semibold transition-colors duration-200"
            style={{ color: "var(--text-primary)" }}
          >
            T.Larksanan
          </motion.a>
        </p>
      </div>
    </footer>
  );
}