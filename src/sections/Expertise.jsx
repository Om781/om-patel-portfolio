import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import {expertise} from "../data/content";
import "../styles/Expertise.css";

export default function Expertise() {
  return (
    <section className="section expertise container" id="expertise">
      <SectionHeading index="02" kicker="Expertise" title="What I work with" />
      <div className="expertise-grid">
        {expertise.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.08}>
            <article className="exp-card glass">
              <header className="exp-card-head">
                <h3>{e.title}</h3>
              </header>
              <p className="exp-blurb mute">{e.blurb}</p>
              <div className="exp-skills">
                {e.skills.map((s) => (
                  <span key={s} className="exp-skill">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
