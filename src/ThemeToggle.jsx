import React from "react";
import { motion } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "./context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className="fixed top-5 right-5 z-50 flex items-center w-16 h-9 rounded-full border px-1"
      style={{
        borderColor: "var(--border-color)",
        background: "linear-gradient(180deg, var(--panel-start) 0%, var(--panel-strong) 100%)",
        boxShadow: "inset 0 2px 5px rgba(0,0,0,0.4), 0 3px 6px var(--shadow-soft)",
      }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="flex items-center justify-center w-7 h-7 rounded-full border"
        style={{
          borderColor: "var(--brass-dark)",
          background: "linear-gradient(180deg, var(--brass-start) 0%, var(--brass-end) 100%)",
          boxShadow: "0 2px 4px rgba(0,0,0,0.4)",
        }}
        animate={{ x: isDark ? 28 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        {isDark ? <FiMoon size={13} color="#2B2F36" /> : <FiSun size={13} color="#2B2F36" />}
      </motion.div>
    </motion.button>
  );
}