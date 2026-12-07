import { GraduationCap, Trophy } from "lucide-react";
export function EducationSection() {
  return (
    <section
      className="section-shell education-section section-pad"
      id="education"
    >
      <div className="section-heading" data-reveal>
        <p className="eyebrow">
          <span />
          FOUNDATIONS & MILESTONES
        </p>
        <h2>
          Always <em>building forward.</em>
        </h2>
      </div>
      <div className="education-grid">
        <article className="education-card" data-reveal>
          <GraduationCap size={28} />
          <p className="eyebrow">AUGUST 2021 — MAY 2025</p>
          <h3>Bennett University</h3>
          <p>
            B.Tech in Computer Science and Engineering
            <br />
            Greater Noida, Uttar Pradesh
          </p>
          <div className="education-grade">
            9.25<span>CGPA</span>
          </div>
        </article>
        <div className="achievement-stack">
          <article data-reveal>
            <Trophy size={23} />
            <div>
              <p className="eyebrow">FEBRUARY 2025 · IIT DELHI</p>
              <h3>zkFHE Hackathon runner-up</h3>
              <p>
                Built ZkLend, a ZKP-based crypto lending app.
                <br />
                <span className="accent">₹25,000 prize.</span>
              </p>
            </div>
          </article>
          <article data-reveal>
            <GraduationCap size={23} />
            <div>
              <p className="eyebrow">ACADEMIC EXCELLENCE</p>
              <h3>A perfect 10.</h3>
              <p>
                Letter of Appreciation for a 10 SGPA
                <br />
                in the third semester.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
