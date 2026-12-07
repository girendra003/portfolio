import type { Project } from "@/data/projects";
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card project-${project.kind}`} data-reveal>
      <div className="project-art" aria-hidden="true">
        <div className="art-grid" />
        {project.kind === "pipeline" ? (
          <div className="pipeline-art">
            <span>APPLICATION</span>
            <i />
            <strong>CDSL</strong>
            <i />
            <div>
              <b>NSE</b>
              <b>BSE</b>
              <b>MCX</b>
            </div>
          </div>
        ) : project.kind === "identity" ? (
          <div className="identity-art">
            <div className="id-avatar" />
            <div className="id-lines">
              <i />
              <i />
              <i />
            </div>
            <span>VERIFIED</span>
            <div className="id-steps">
              <b />
              <b />
              <b />
              <b />
            </div>
          </div>
        ) : project.kind === "stream" ? (
          <div className="stream-art">
            <div className="stream-orbit" />
            <div className="stream-core">K</div>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} style={{ top: `${22 + i * 14}%` }} />
            ))}
          </div>
        ) : project.kind === "search" ? (
          <div className="search-art">
            <span>contract.search</span>
            <div>
              <i />
              NIFTY <b>INDEX</b>
            </div>
            <div>
              <i />
              BANKNIFTY <b>INDEX</b>
            </div>
            <div>
              <i />
              SENSEX <b>INDEX</b>
            </div>
          </div>
        ) : project.kind === "chain" ? (
          <div className="chain-art">
            <span />
            <i />
            <span />
            <i />
            <span />
          </div>
        ) : (
          <div className="proof-art">
            <div />
            <span>zk</span>
            <small>VERIFY WITHOUT REVEALING</small>
          </div>
        )}
      </div>
      <div className="project-body">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
        <div className="project-result">
          <span className="result-dot" />
          {project.outcome}
        </div>
        <details>
          <summary>
            Explore the work <span>+</span>
          </summary>
          <p>{project.detail}</p>
        </details>
      </div>
    </article>
  );
}
