import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
export function WorkSection() {
  return (
    <section className="work-section section-pad" id="work">
      <div className="section-shell">
        <div className="section-heading split-heading" data-reveal>
          <div>
            <p className="eyebrow">
              <span />
              SELECTED ENGINEERING WORK
            </p>
            <h2>
              Complex problems.
              <br />
              <em>Considered solutions.</em>
            </h2>
          </div>
          <p>
            Financial infrastructure, resilient pipelines
            <br className="desktop-break" /> and a little zero-knowledge
            exploration.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
        <p className="work-footnote">
          Company projects are professional contributions at PACE. Visuals are
          conceptual; private source code and production infrastructure are not
          published.
        </p>
      </div>
    </section>
  );
}
