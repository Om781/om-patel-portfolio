import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import {IconArrow, IconGithub} from "../components/Icons";
import {projects, openSource} from "../data/content";
import "../styles/Work.css";

export default function Work() {
  return (
    <section className="section work container" id="work">
      <SectionHeading index="04" kicker="Selected Work" title="Systems I've built" />
      <div className="work-grid">
        {openSource.map((o) => (
          <Reveal key={o.name} className="oss-cell">
            <a
              className="proj oss glass"
              href={o.url}
              target="_blank"
              rel="noreferrer"
            >
              <span className="proj-scan" />
              <header className="proj-head">
                <span className="proj-id mono">OPEN SOURCE</span>
                <span className="proj-year mono">{o.year}</span>
              </header>
              <div className="oss-body">
                <div className="oss-main">
                  <h3 className="proj-name">{o.name}</h3>
                  <p className="proj-desc mute">{o.desc}</p>
                </div>
                <div className="oss-side">
                  <p className="oss-flow mono">
                    {o.flow.map((step, i) => (
                      <span key={step} className="oss-flow-item">
                        {i > 0 && (
                          <span className="oss-arrow" aria-hidden="true">
                            →
                          </span>
                        )}
                        <span className="oss-step">{step}</span>
                      </span>
                    ))}
                  </p>
                  <ul className="oss-points">
                    {o.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="proj-tags">
                {o.tags.map((t) => (
                  <span key={t} className="proj-tag">
                    {t}
                  </span>
                ))}
              </div>
              <footer className="proj-foot">
                <span className="proj-metric">{o.metric}</span>
                <span className="proj-org">
                  <IconGithub /> Read the code <IconArrow />
                </span>
              </footer>
            </a>
          </Reveal>
        ))}
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.07}>
            <a
              className="proj glass"
              href={p.url}
              target="_blank"
              rel="noreferrer"
            >
              <span className="proj-scan" />
              <header className="proj-head">
                <span className="proj-id mono">{p.id}</span>
                <span className="proj-year mono">{p.year}</span>
              </header>
              <h3 className="proj-name">{p.name}</h3>
              <p className="proj-desc mute">{p.desc}</p>
              <div className="proj-tags">
                {p.tags.map((t) => (
                  <span key={t} className="proj-tag">
                    {t}
                  </span>
                ))}
              </div>
              <footer className="proj-foot">
                <span className="proj-metric">{p.metric}</span>
                <span className="proj-org">
                  {p.org} <IconArrow />
                </span>
              </footer>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
