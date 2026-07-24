import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FiGithub, FiLinkedin, FiFacebook, FiMail, FiPhone, FiArrowDown } from "react-icons/fi";
import { socials } from "./config/socials";
import myImage from './assets/lar.png';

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

// Maps config keys -> icons (config only carries key/label/url, not icons)
const SOCIAL_ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  facebook: FiFacebook,
  email: FiMail,
  phone: FiPhone,
};

export default function Home() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6 overflow-hidden"
      style={{
        background:
          "repeating-linear-gradient(100deg, var(--bg-a) 0px, var(--bg-b) 2px, var(--bg-c) 4px), linear-gradient(180deg, var(--bg-grad-start) 0%, var(--bg-grad-end) 100%)",
      }}
    >
      <div className="relative max-w-6xl w-full mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        {/* Left: nameplate + copy + controls, mounted on a riveted sub-panel */}
        <div
          className="relative rounded-2xl border border-black/20 p-8 md:p-10"
          style={{
            background: "linear-gradient(180deg, var(--plate-start) 0%, var(--plate-end) 100%)",
            borderColor: "var(--border-color)",
            boxShadow: "inset 0 1px 0 var(--highlight-soft), 0 10px 24px var(--shadow-soft)",
          }}
        >
          <Screw className="top-3 left-3" />
          <Screw className="top-3 right-3" />
          <Screw className="bottom-3 left-3" />
          <Screw className="bottom-3 right-3" />

          <span
            className="inline-block px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-[0.2em] mb-6 border"
            style={{
              background: "var(--paper-bg)",
              color: "var(--paper-text)",
              borderColor: "var(--border-color)",
              boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)",
            }}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full mr-2 align-middle"
              style={{ background: "var(--success)", boxShadow: "0 0 5px 2px rgba(95,217,122,0.5)" }}
            />
            Available for work
          </span>

          <h1
            className="text-4xl md:text-5xl leading-tight mb-4"
            style={{
              fontFamily: "'Oswald', sans-serif",
              color: "var(--text-primary)",
              textShadow: "0 1px 0 var(--highlight-soft), 0 -1px 0 rgba(0,0,0,0.35)",
              letterSpacing: "0.01em",
            }}
          >
            T.Larksanan
            <br />
            <span style={{ color: "var(--brass-dark)" }}>Product &amp; Frontend Engineer</span>
          </h1>

          <p className="font-mono text-sm max-w-md mb-8" style={{ color: "var(--text-secondary)" }}>
            I build tactile, considered interfaces — from the first sketch
            to shipped, production-grade React. Currently designing tools
            for small engineering teams.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {/* Primary CTA */}
            <Button
              asChild
              className="rounded-full px-6 py-2.5 h-auto text-[11px] font-mono uppercase tracking-[0.12em] border bg-transparent hover:bg-transparent"
              style={{
                background: "linear-gradient(180deg, var(--brass-start) 0%, var(--brass-mid) 45%, var(--brass-end) 100%)",
                borderColor: "var(--border-color)",
                color: "#2B2F36",
                boxShadow: "0 3px 0 rgba(0,0,0,0.3), 0 6px 10px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.7)",
              }}
            >
              <motion.a href="#work" whileTap={{ scale: 0.95, y: 1 }}>
                View My Work
              </motion.a>
            </Button>

            {/* Social buttons — same push-button language as the header */}
            <div className="flex items-center gap-2">
              {socials.map(({ key, url }) => {
                const Icon = SOCIAL_ICONS[key] || FiMail;
                return (
                  <motion.a
                    key={key}
                    href={url}
                    target={key === "email" || key === "phone" ? undefined : "_blank"}
                    rel="noreferrer"
                    className="flex items-center justify-center w-10 h-10 rounded-lg border"
                    style={{ ...raised, borderColor: "var(--border-color)" }}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label={key}
                  >
                    <Icon size={15} style={{ color: "var(--text-secondary)" }} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: brass-framed portrait porthole */}
        <div className="flex justify-center md:justify-end">
          <div
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-3"
            style={{
              background: "linear-gradient(180deg, var(--brass-start) 0%, var(--brass-mid) 45%, var(--brass-end) 100%)",
              boxShadow: "0 10px 30px var(--shadow-soft), inset 0 2px 4px rgba(255,255,255,0.5)",
            }}
          >
            <div
              className="w-full h-full rounded-full overflow-hidden border-4"
              style={{ borderColor: "var(--brass-dark)", boxShadow: "inset 0 4px 12px rgba(0,0,0,0.55)" }}
            >
              <img
                src={myImage}
                alt="Portrait of T.Larksanan"
                className="w-full h-full object-cover"
              />
            </div>
            {/* rim highlight */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{ boxShadow: "inset 0 2px 6px rgba(255,255,255,0.6)" }}
            />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em]"
        style={{ color: "var(--text-secondary)" }}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        Scroll
        <FiArrowDown size={14} />
      </motion.a>
    </section>
  );
}