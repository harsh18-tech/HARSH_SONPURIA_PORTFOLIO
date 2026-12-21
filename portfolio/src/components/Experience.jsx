import Reveal from "./Reveal";
import { experience, certifications, achievements } from "../data/personal";

function Extras({ title, items }) {
  return (
    <div className="extra">
      <h3>{title}</h3>
      {items.length ? (
        <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
      ) : (
        <p className="placeholder">[Placeholder: add your {title.toLowerCase()} in src/data/personal.js]</p>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section className="section container" id="experience" aria-labelledby="exp-title">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">04 / THE JOURNEY</p>
          <h2 id="exp-title">Learning by<br /><span className="gradient-text">doing.</span></h2>
        </div>
        <p className="section-note">Where I have worked and what I did there.</p>
      </Reveal>

      <ol className="timeline">
        {experience.map((e, i) => (
          <Reveal as="li" className="timeline-item" key={e.title + e.org} delay={i * 70}>
            <div className="timeline-date">{e.date.toUpperCase()}</div>
            <div className="timeline-content">
              <span className="timeline-dot" aria-hidden="true" />
              <h3>{e.title}</h3>
              <h4>{e.org}</h4>
              <p>{e.text}</p>
              <ul className="chips">{e.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="extras">
        <Extras title="Certifications" items={certifications} />
        <Extras title="Achievements" items={achievements} />
      </Reveal>
    </section>
  );
}
