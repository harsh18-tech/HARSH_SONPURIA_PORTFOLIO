import Reveal from "./Reveal";
import { education as ed } from "../data/personal";

export default function Education() {
  return (
    <section className="education container" id="education" aria-labelledby="edu-title">
      <Reveal className="edu-card">
        <div>
          <p className="eyebrow">05 / EDUCATION</p>
          <h2 id="edu-title">{ed.degree}, {ed.branch}</h2>
          <p className="edu-college">{ed.college}, {ed.city}</p>
        </div>
        <dl className="edu-facts">
          <div><dt>Status</dt><dd>{ed.status}</dd></div>
          <div><dt>Period</dt><dd className={ed.period.startsWith("[") ? "placeholder" : ""}>{ed.period}</dd></div>
          <div><dt>CGPA</dt><dd>{ed.cgpa}</dd></div>
        </dl>
      </Reveal>
    </section>
  );
}
