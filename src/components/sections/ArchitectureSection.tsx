import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
export function ArchitectureSection() {
  return (
    <section className="section-shell section-pad" id="architecture">
      <div className="section-heading split-heading" data-reveal>
        <div>
          <p className="eyebrow">
            <span />
            INSIDE THE SYSTEM
          </p>
          <h2>
            Built to keep going.
            <br />
            <em>Even when things don’t.</em>
          </h2>
        </div>
        <p>
          Explore a conceptual event-driven pipeline.
          <br />
          Then see what happens when storage pauses.
        </p>
      </div>
      <p className="architecture-label">
        Conceptual event-processing flow, inspired by my Kafka work. Not a
        production topology or live system.
      </p>
      <ArchitectureDiagram />
    </section>
  );
}
