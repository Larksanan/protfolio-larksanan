"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  FiHome,
  FiUser,
  FiCode,
  FiBriefcase,
  FiMail,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
} from "react-icons/fi";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: FiHome, href: "#home" },
  { id: "about", label: "About", icon: FiUser, href: "#about" },
  { id: "work", label: "Work", icon: FiBriefcase, href: "#work" },
  { id: "skills", label: "Skills", icon: FiCode, href: "#skills" },
  { id: "contact", label: "Contact", icon: FiMail, href: "#contact" },
];

/** A tiny bolted screw head, used at the panel's corners. */
const Screw = ({ className = "" }) => (
  <div
    className={`absolute w-3 h-3 rounded-full pointer-events-none ${className}`}
    style={{
      background:
        "radial-gradient(circle at 35% 30%, #F0DFB8 0%, #B8863E 45%, #6B4A1E 100%)",
      boxShadow: "0 1px 2px rgba(0,0,0,0.6), inset 0 0 1px rgba(255,255,255,0.6)",
    }}
  >
    <div
      className="absolute inset-0 m-auto w-[7px] h-[1.5px] rounded-full rotate-45"
      style={{ background: "rgba(0,0,0,0.55)" }}
    />
  </div>
);

export default function Header() {
  const [active, setActive] = useState("home");
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const buttonBase =
    "relative flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-[11px] tracking-[0.12em] uppercase transition-shadow duration-150";

  // "Resting" — button sits proud of the panel
  const raised = {
    background: "linear-gradient(180deg, #E4E7EB 0%, #C7CDD4 55%, #AEB6BF 100%)",
    boxShadow:
      "0 3px 0 rgba(0,0,0,0.25), 0 6px 10px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.8), inset 0 -2px 3px rgba(0,0,0,0.08)",
  };

  // "Pressed" — button sunk into the panel (active state / tap feedback)
  const pressed = {
    background: "linear-gradient(180deg, #AEB6BF 0%, #C7CDD4 100%)",
    boxShadow: "inset 0 2px 5px rgba(0,0,0,0.45), inset 0 -1px 0 rgba(255,255,255,0.4)",
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 select-none">
      <div
        className="relative w-full border-b border-black/30"
        style={{
          background:
            "repeating-linear-gradient(100deg, #C6CBD1 0px, #D3D8DD 2px, #BCC2C9 4px), linear-gradient(180deg, #D6DADE 0%, #B7BEC6 100%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), 0 6px 16px rgba(0,0,0,0.35)",
        }}
      >
        <Screw className="top-2 left-2" />
        <Screw className="top-2 right-2" />
        <Screw className="bottom-2 left-2 hidden md:block" />
        <Screw className="bottom-2 right-2 hidden md:block" />

        <div className="max-w-6xl mx-auto flex items-center justify-between px-8 py-3">
          {/* Engraved nameplate / logo */}
          <a
            href="#home"
            className="px-4 py-2 rounded-md border border-black/20"
            style={{
              background: "#EDE7DA",
              boxShadow: "inset 0 1px 3px rgba(0,0,0,0.35), inset 0 -1px 0 rgba(255,255,255,0.5)",
            }}
          >
            <span
              className="text-lg tracking-[0.15em] uppercase"
              style={{
                fontFamily: "'Oswald', sans-serif",
                color: "#2B2F36",
                textShadow: "0 1px 0 rgba(255,255,255,0.6), 0 -1px 0 rgba(0,0,0,0.4)",
              }}
            >
              A. Novak
            </span>
          </a>

          {/* Desktop nav — physical push buttons */}
          <nav className="hidden md:flex items-center gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActive(item.id)}
                  className={buttonBase}
                  style={isActive ? pressed : raised}
                  whileTap={{ scale: 0.96 }}
                  whileHover={!isActive ? { y: -1 } : {}}
                >
                  {isActive && (
                    <span
                      className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                      style={{ background: "#5FD97A", boxShadow: "0 0 6px 2px rgba(95,217,122,0.7)" }}
                    />
                  )}
                  <Icon size={13} style={{ color: "#3A3F47" }} />
                  {item.label}
                </motion.a>
              );
            })}
          </nav>

          {/* Right-side controls */}
          <div className="flex items-center gap-3">
            {/* Rocker toggle — theme switch */}
            <button
              onClick={() => setDark((d) => !d)}
              className="relative w-14 h-7 rounded-full border border-black/30"
              style={{ background: "#9099A3", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.5)" }}
              aria-label="Toggle theme"
            >
              <motion.div
                className="absolute top-[3px] w-5 h-5 rounded-full flex items-center justify-center"
                style={{
                  background: "radial-gradient(circle at 35% 30%, #F0DFB8, #B8863E 60%, #6B4A1E)",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.6)",
                }}
                animate={{ left: dark ? 30 : 3 }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
              >
                {dark ? <FiMoon size={11} color="#2B2F36" /> : <FiSun size={11} color="#2B2F36" />}
              </motion.div>
            </button>

            {/* CTA — glossy brass button (shadcn Button, restyled) */}
            <Button
              asChild
              className="rounded-full px-5 py-2 h-auto text-[11px] font-mono uppercase tracking-[0.12em] border border-black/30 text-[#2B2F36] hover:text-[#2B2F36] bg-transparent hover:bg-transparent"
              style={{
                background: "linear-gradient(180deg, #F3E3B8 0%, #D9B876 45%, #B8863E 100%)",
                boxShadow: "0 3px 0 rgba(0,0,0,0.3), 0 6px 10px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.7)",
              }}
            >
              <motion.a href="#contact" whileTap={{ scale: 0.95, y: 1 }}>
                Hire Me
              </motion.a>
            </Button>

            {/* Mobile menu toggle */}
            <motion.button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-black/20"
              style={raised}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMenuOpen((m) => !m)}
              aria-label="Menu"
            >
              {menuOpen ? <FiX size={16} /> : <FiMenu size={16} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile nav panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-b border-black/30"
            style={{ background: "#C7CDD4" }}
          >
            <div className="flex flex-col gap-2 p-4">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActive(item.id);
                      setMenuOpen(false);
                    }}
                    className={buttonBase + " justify-center"}
                    style={isActive ? pressed : raised}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Icon size={13} />
                    {item.label}
                  </motion.a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}