import { profile } from "@/data/profile";
import { Github, Linkedin, Mail, Download } from "lucide-react";
export function ContactSection() {
  return (
    <section id="contact" className="contact-section section-pad">
      <div className="section-shell">
        <div className="contact-overline">
          <p className="eyebrow">
            <span />
            LET’S CONNECT
          </p>
          <span className="mono">
            THE NEXT GOOD SYSTEM STARTS WITH A CONVERSATION.
          </span>
        </div>
        <h2 data-reveal>
          Let’s build
          <br />
          something <em>that lasts.</em>
        </h2>
        <div className="contact-bottom">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
            <Mail size={25} />
          </a>
          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <Github size={16} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Linkedin size={16} />
            </a>
            <a href={profile.resume} download>
              Resume <Download size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
