"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { expertise } from "@/data/profile";
import { Braces, Database, Radio, Container, Code2 } from "lucide-react";
const icons = [Braces, Database, Radio, Container, Code2];
export function Expertise() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const item = expertise[active];
  return (
    <div className="expertise-layout">
      <div
        className="skill-tabs"
        role="tablist"
        aria-label="Technology categories"
        aria-orientation="vertical"
      >
        {expertise.map((skill, i) => {
          const Icon = icons[i];
          return (
            <button
              key={skill.name}
              id={`skill-tab-${i}`}
              role="tab"
              aria-selected={active === i}
              aria-controls="skill-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (
                  [
                    "ArrowDown",
                    "ArrowUp",
                    "ArrowRight",
                    "ArrowLeft",
                    "Home",
                    "End",
                  ].includes(e.key)
                ) {
                  e.preventDefault();
                  const next =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? expertise.length - 1
                        : (i +
                            (["ArrowDown", "ArrowRight"].includes(e.key)
                              ? 1
                              : -1) +
                            expertise.length) %
                          expertise.length;
                  setActive(next);
                  document.getElementById(`skill-tab-${next}`)?.focus();
                }
              }}
            >
              <Icon size={21} />
              <span>{skill.name}</span>
              <span className="tab-count">
                {String(skill.tools.length).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id="skill-panel"
        aria-labelledby={`skill-tab-${active}`}
        tabIndex={0}
        className="skill-panel"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: reduce ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <span className="mono accent">
              {item.name.toUpperCase()} / TOOLKIT
            </span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="tool-grid">
              {item.tools.map((tool, i) => (
                <div key={tool}>
                  <span className="tool-symbol">
                    {["{ }", "[ ]", "/ /", "< >", "( )", "::"][i % 6]}
                  </span>
                  <span>{tool}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
