"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
const links = [
  ["Work", "#work"],
  ["Expertise", "#expertise"],
  ["Experience", "#experience"],
  ["About", "#about"],
];
export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <a className="wordmark" href="#home" aria-label="Girendra Sinsinwar home">
        <span className="brand-symbol">
          g<span>.</span>
        </span>
        <span>
          GIRENDRA
          <br />
          <span className="wordmark-last">SINSINWAR</span>
        </span>
      </a>
      <nav
        id="mobile-nav"
        aria-label="Main navigation"
        className={open ? "nav-links open" : "nav-links"}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            document.getElementById("menu-toggle")?.focus();
          }
        }}
      >
        {links.map(([name, href]) => (
          <a key={name} href={href} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}
      </nav>
      <a className="nav-contact" href="#contact">
        Let’s talk <span className="contact-dot" />
      </a>
      <button
        id="menu-toggle"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
