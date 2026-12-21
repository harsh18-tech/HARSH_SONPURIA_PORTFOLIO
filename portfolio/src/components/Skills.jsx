import Reveal from "./Reveal";
import { skillGroups } from "../data/skills";

export default function Skills() {
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal className="skills-head">
          <p className="eyebrow">03 / MY TOOLKIT</p>
          <h2 id="skills-title">Tools I use.<br /><span className="gradient-text">Skills I grow.</span></h2>
        </Reveal>
        <div className="skill-groups">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.name} delay={gi * 80} className="skill-group">
              <h3>{g.name}</h3>
              <ul>
                {g.items.map((s) => (
                  <li className="skill-card" key={s.name} data-hover>
                    <span className="skill-mark" aria-hidden="true">{s.mark}</span>
                    <span>{s.name}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
