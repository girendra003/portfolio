import { AboutPortrait } from "@/components/AboutPortrait";
export function AboutSection() {
  return (
    <section id="about" className="section-shell about-section section-pad">
      <div className="section-heading" data-reveal>
        <p className="eyebrow">
          <span />
          THE ENGINEER BEHIND THE SYSTEMS
        </p>
        <h2>
          Good systems don’t
          <br />
          happen by <em>accident.</em>
        </h2>
      </div>
      <div className="about-grid">
        <AboutPortrait />
        <div className="about-copy" data-reveal>
          <p className="lead">
            I’m Girendra, a backend engineer turning complex workflows into
            dependable infrastructure.
          </p>
          <p>
            At PACE Stock Broking Services, I build the services behind
            financial products: from account opening and KYC to event processing
            and contract search.
          </p>
          <p>
            My focus is Go, distributed systems and the engineering decisions
            that keep production running. Clear boundaries. Durable data.
            Visibility when it matters.
          </p>
          <a className="text-link" href="#experience">
            My engineering journey <span>+</span>
          </a>
        </div>
        <div className="impact-grid" data-reveal>
          <div>
            <strong>
              <span className="stat-number" data-count="162">
                162
              </span>
              k<span>+</span>
            </strong>
            <p>
              Active users supported
              <br />
              by KYC onboarding
            </p>
          </div>
          <div>
            <strong>
              <span className="stat-number" data-count="60">
                60
              </span>
              <span>%</span>
            </strong>
            <p>
              Lower operational costs
              <br />
              in account opening
            </p>
          </div>
          <div>
            <strong>
              3–4<span>min</span>
            </strong>
            <p>
              Automated trading
              <br />
              account opening
            </p>
          </div>
          <div>
            <strong>
              <span className="stat-number" data-count="1.5">
                1.5
              </span>
              <span>+ yrs</span>
            </strong>
            <p>
              Backend experience
              <br />
              as stated in my resume
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
