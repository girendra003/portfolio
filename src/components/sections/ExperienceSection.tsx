import { experience, profile } from "@/data/profile";
import { Check, Download } from "lucide-react";
export function ExperienceSection() {
  return (
    <section className="section-shell section-pad" id="experience">
      <div className="section-heading split-heading" data-reveal>
        <div>
          <p className="eyebrow">
            <span />
            PROFESSIONAL EXPERIENCE
          </p>
          <h2>
            Real systems.
            <br />
            <em>Real responsibility.</em>
          </h2>
        </div>
        <a href={profile.resume} download className="button button-outline">
          <Download size={16} />
          Full resume
        </a>
      </div>
      <div className="experience-list">
        {experience.map((job, i) => (
          <article className="experience-item" key={job.company} data-reveal>
            <div className="experience-meta">
              <span className={`experience-mark ${i === 0 ? "current" : ""}`} />
              <p className="mono">{job.date}</p>
              <span>{job.location}</span>
            </div>
            <div className="experience-detail">
              <p className="eyebrow accent">{job.role}</p>
              <h3>{job.company}</h3>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>
                    <Check size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
