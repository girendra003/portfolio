import { Expertise } from "@/components/Expertise";
export function ExpertiseSection() {
  return (
    <section className="expertise-section section-pad" id="expertise">
      <div className="section-shell">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">
            <span />
            TECHNICAL EXPERTISE
          </p>
          <h2>
            The tools change.
            <br />
            <em>The fundamentals stay.</em>
          </h2>
        </div>
        <Expertise />
      </div>
    </section>
  );
}
