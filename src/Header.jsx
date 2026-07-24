import { useState } from "react";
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
import { useTheme } from "./context/ThemeContext";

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
        "radial-gradient(circle at 35% 30%, var(--brass-start) 0%, var(--brass-end) 45%, var(--brass-dark) 100%)",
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
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  const buttonBase =
    "relative flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-[11px] tracking-[0.12em] uppercase transition-shadow duration-150";

  // "Resting" — button sits proud of the panel
  const raised = {
    background: "linear-gradient(180deg, var(--panel-start) 0%, var(--panel-mid) 55%, var(--panel-strong) 100%)",
    boxShadow:
      "0 3px 0 rgba(0,0,0,0.25), 0 6px 10px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.8), inset 0 -2px 3px rgba(0,0,0,0.08)",
  };

  // "Pressed" — button sunk into the panel (active state / tap feedback)
  const pressed = {
    background: "linear-gradient(180deg, var(--panel-strong) 0%, var(--panel-mid) 100%)",
    boxShadow: "inset 0 2px 5px rgba(0,0,0,0.45), inset 0 -1px 0 rgba(255,255,255,0.4)",
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 select-none">
      <div
        className="relative w-full border-b"
        style={{
          borderColor: "var(--border-color)",
          background:
            "repeating-linear-gradient(100deg, var(--stripe) 0px, var(--stripe-light) 2px, var(--stripe-end) 4px), linear-gradient(180deg, var(--panel-strong-alt) 0%, var(--section-end) 100%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.15), 0 6px 16px rgba(0,0,0,0.2)",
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
            className="px-4 py-2 rounded-md border"
            style={{
              background: "var(--panel-paper)",
              borderColor: "var(--border-color)",
              boxShadow: "inset 0 1px 3px rgba(0,0,0,0.25), inset 0 -1px 0 rgba(255,255,255,0.4)",
            }}
          >
            <span
              className="text-lg tracking-[0.15em] uppercase"
              style={{
                fontFamily: "'Oswald', sans-serif",
                color: "var(--text-primary)",
                textShadow: "0 1px 0 rgba(255,255,255,0.6), 0 -1px 0 rgba(0,0,0,0.4)",
              }}
            >
              T.Larksanan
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
                  style={{ ...(isActive ? pressed : raised), color: "var(--text-primary)" }}
                  whileTap={{ scale: 0.96 }}
                  whileHover={!isActive ? { y: -1 } : {}}
                >
                  {isActive && (
                    <span
                      className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                      style={{ background: "var(--accent)", boxShadow: "0 0 6px 2px var(--accent-glow)" }}
                    />
                  )}
                  <Icon size={13} style={{ color: "var(--text-secondary)" }} />
                  {item.label}
                </motion.a>
              );
            })}
          </nav>

          {/* Right-side controls */}
          <div className="flex items-center gap-3">
            {/* Rocker toggle — theme switch (shared context, not local state) */}
            <button
              onClick={toggleTheme}
              className="relative w-14 h-7 rounded-full border"
              style={{ background: "var(--panel-mid)", borderColor: "var(--border-color)", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.5)" }}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              <motion.div
                className="absolute top-[3px] w-5 h-5 rounded-full flex items-center justify-center"
                style={{
                  background: "radial-gradient(circle at 35% 30%, var(--accent-light), var(--accent) 60%, var(--brass-dark))",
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
              className="rounded-full px-5 py-2 h-auto text-[11px] font-mono uppercase tracking-[0.12em] border bg-transparent hover:bg-transparent"
              style={{
                color: "#2B2F36",
                borderColor: "var(--border-color)",
                background: "linear-gradient(180deg, var(--accent-light) 0%, var(--accent-strong) 45%, var(--accent) 100%)",
                boxShadow: "0 3px 0 rgba(0,0,0,0.3), 0 6px 10px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.7)",
              }}
            >
              <motion.a href="#contact" whileTap={{ scale: 0.95, y: 1 }}>
                Hire Me
              </motion.a>
            </Button>

            {/* Mobile menu toggle */}
            <motion.button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border"
              style={{ ...raised, borderColor: "var(--border-color)", color: "var(--text-primary)" }}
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
            className="md:hidden overflow-hidden border-b"
            style={{ background: "var(--panel-mid)", borderColor: "var(--border-color)" }}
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
                    style={{ ...(isActive ? pressed : raised), color: "var(--text-primary)" }}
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