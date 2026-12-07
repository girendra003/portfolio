import { HeroScene } from "@/components/hero/HeroScene";
import { profile } from "@/data/profile";
import { Github, Linkedin, Mail, Download } from "lucide-react";
export function HeroSection() {
  return (
    <section
      className="hero section-shell"
      id="home"
      aria-labelledby="hero-heading"
    >
      <div className="hero-topline">
        <span className="mono">
          BACKEND ENGINEER / GO & DISTRIBUTED SYSTEMS
        </span>
        <span className="mono hero-location">
          BASED IN INDIA · BUILDING AT SCALE
        </span>
      </div>
      <div className="hero-main">
        <div className="hero-copy">
          <div className="hero-intro">
            <span className="tiny-cross">+</span>
            <span>
              Behind every seamless experience,
              <br />
              there’s a system that works.
            </span>
          </div>
          <h1 className="hero-title" id="hero-heading">
            <span className="line">
              <span>Girendra</span>
            </span>
            <span className="line">
              <span>
                Sinsinwar<span className="accent">.</span>
              </span>
            </span>
          </h1>
          <div className="hero-role">
            <span className="role-line" />
            Backend Engineer
          </div>
          <p className="hero-description">
            Go backend engineer building reliable financial systems
          </p>
          <p className="hero-context">
            I build account onboarding and event-processing systems at PACE
            Stock Broking Services.
          </p>
          <div className="hero-actions">
            <a className="button button-primary magnetic" href="#work">
              Explore my work <span className="button-square" />
            </a>
            <a
              className="button button-outline magnetic"
              href={profile.resume}
              download
            >
              <Download size={17} />
              Download resume
            </a>
          </div>
          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={16} />
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail size={16} />
              Email
            </a>
          </div>
        </div>
        <HeroScene />
      </div>
      <div className="hero-bottom">
        <p>
          SCALABLE FINANCIAL SYSTEMS.
          <br />
          <span>BUILT WITH GO. DESIGNED FOR REAL LIFE.</span>
        </p>
        <a href="#about" className="scroll-cue">
          <span className="scroll-mouse" />
          Scroll to explore
        </a>
        <span className="mono hero-bottom-end">
          LESS NOISE. MORE RELIABILITY.
        </span>
      </div>
    </section>
  );
}
