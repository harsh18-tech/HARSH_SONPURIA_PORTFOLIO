import Reveal from "./Reveal";
import { about, stats } from "../data/personal";

export default function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <Reveal className="about-visual" aria-hidden="true">
          <div className="about-blob" />
          <div className="about-note note-top">CURIOUS<br />BY DEFAULT ↗</div>
          <div className="about-note note-bottom">LEARN. BUILD.<br />REPEAT.</div>
          <div className="about-big">H<span>.</span></div>
        </Reveal>
        <Reveal className="about-copy" delay={120}>
          <p className="eyebrow">02 / A LITTLE ABOUT ME</p>
          <h2 id="about-title">Developer at heart.<br /><span className="gradient-text">Curious by nature.</span></h2>
          {about.map((t) => <p key={t}>{t}</p>)}
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
