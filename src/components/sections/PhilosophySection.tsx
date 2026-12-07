import { ShieldCheck, Workflow, Terminal } from "lucide-react";
export function PhilosophySection() {
  return (
    <section className="philosophy-section section-pad">
      <div className="section-shell">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">
            <span />
            HOW I THINK
          </p>
          <h2>
            Reliability is a<br />
            <em>design decision.</em>
          </h2>
        </div>
        <div className="principles">
          {[
            {
              icon: ShieldCheck,
              title: "Design for failure.",
              text: "Dependencies will fail. Design boundaries and recovery paths with that reality in mind.",
            },
            {
              icon: Workflow,
              title: "Make complexity explicit.",
              text: "Clear contracts, focused services and understandable data flows make systems easier to evolve.",
            },
            {
              icon: Terminal,
              title: "Build for the operator.",
              text: "A service is only as useful as your ability to understand what it is doing in production.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article key={title} data-reveal>
              <Icon size={26} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
