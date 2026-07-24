import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiMail, FiGithub, FiLinkedin, FiCheck } from "react-icons/fi";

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

const inset = {
  background: "var(--input-bg)",
  boxShadow: "inset 0 3px 8px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(0,0,0,0.4)",
};

const SOCIALS = [
  { id: "email", label: "Email", icon: FiMail, href: "mailto:you@example.com" },
  { id: "github", label: "GitHub", icon: FiGithub, href: "#" },
  { id: "linkedin", label: "LinkedIn", icon: FiLinkedin, href: "#" },
];

const Field = ({ label, id, type = "text", as = "input", value, onChange, placeholder }) => {
  const Tag = as;
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[9px] uppercase tracking-[0.15em]"
        style={{ color: "var(--text-secondary)" }}
      >
        {label}
      </label>
      <Tag
        id={id}
        type={as === "input" ? type : undefined}
        rows={as === "textarea" ? 5 : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 rounded-lg outline-none font-mono text-sm resize-none"
        style={{
          ...inset,
          color: "var(--input-text)",
          border: "1px solid rgba(0,0,0,0.4)",
        }}
      />
    </div>
  );
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setTimeout(() => {
        setStatus("idle");
        setForm({ name: "", email: "", message: "" });
      }, 2200);
    }, 900);
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-6"
      style={{
        background:
          "repeating-linear-gradient(100deg, var(--bg-a) 0px, var(--bg-b) 2px, var(--bg-c) 4px), linear-gradient(180deg, var(--bg-grad-start) 0%, var(--bg-grad-end) 100%)",
      }}
    >
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span
            className="inline-block px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-[0.2em] mb-4 border"
            style={{ background: "var(--paper-bg)", color: "var(--paper-text)", borderColor: "var(--border-color)", boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)" }}
          >
            Contact
          </span>
          <h2
            className="text-3xl md:text-4xl"
            style={{
              fontFamily: "'Oswald', sans-serif",
              color: "var(--text-primary)",
              textShadow: "0 1px 0 var(--highlight-soft), 0 -1px 0 rgba(0,0,0,0.35)",
            }}
          >
            Send a Transmission
          </h2>
        </div>

        {/* Riveted control panel */}
        <div
          className="relative rounded-2xl border p-6 md:p-8 mb-8"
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

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Name"
                id="name"
                value={form.name}
                onChange={handleChange("name")}
                placeholder="T Larksanan"
              />
              <Field
                label="Email"
                id="email"
                type="email"
                value={form.email}
                onChange={handleChange("email")}
                placeholder="larksanan@example.com"
              />
            </div>
            <Field
              label="Message"
              id="message"
              as="textarea"
              value={form.message}
              onChange={handleChange("message")}
              placeholder="What are we building?"
            />

            <motion.button
              type="submit"
              disabled={status !== "idle"}
              className="mt-1 flex items-center justify-center gap-2 py-3 rounded-lg font-mono text-[11px] uppercase tracking-[0.15em]"
              style={{ ...(status === "sent" ? pressed : raised), color: "var(--text-primary)" }}
              whileHover={status === "idle" ? { y: -1 } : {}}
              whileTap={status === "idle" ? pressed : {}}
            >
              {status === "idle" && (
                <>
                  <FiSend size={13} /> Send Message
                </>
              )}
              {status === "sending" && "Transmitting..."}
              {status === "sent" && (
                <>
                  <FiCheck size={13} style={{ color: "var(--success)" }} /> Message Sent
                </>
              )}
            </motion.button>
          </form>
        </div>

        {/* Social row */}
        <div className="flex justify-center gap-3">
          {SOCIALS.map((s) => {
            const Icon = s.icon;
            return (
              <motion.a
                key={s.id}
                href={s.href}
                aria-label={s.label}
                className="flex items-center justify-center w-11 h-11 rounded-full border"
                style={{ ...raised, borderColor: "var(--border-color)" }}
                whileHover={{ y: -2 }}
                whileTap={pressed}
              >
                <Icon size={16} style={{ color: "var(--text-primary)" }} />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}