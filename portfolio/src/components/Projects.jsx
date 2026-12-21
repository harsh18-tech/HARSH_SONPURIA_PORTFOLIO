import { useRef, useState } from "react";
import Reveal from "./Reveal";
import Icon from "./Icon";
import { projects } from "../data/projects";
import { useReducedMotion } from "../hooks/useReducedMotion";

// Original CSS-built previews (no screenshots, so nothing to fake or break).
const heatLevels = [8,10,14,20,18,12,8,6,6,5,10,18,30,50,45,28,16,12,10,7,14,26,55,90,75,45,30,20,14,8,10,16,32,55,50,35,22,14,10,6];

function Visual({ kind, index }) {
  return (
    <div className={`project-visual visual-${kind}`} aria-hidden="true">
      {kind === "heat" && (
        <>
          <div className="heat-label">HEAT<br />WATCH</div>
          <div className="heat-map">
            {heatLevels.map((o, i) => <i key={i} style={{ opacity: o / 100 }} />)}
          </div>
        </>
      )}
      {kind === "threat" && (
        <>
          <div className="shield">⌁</div>
          <div className="threat-window">
            <span>THREAT ANALYSIS</span>
            <b>Suspicious link detected</b>
            <div className="threat-line" />
            <small>RISK LEVEL: HIGH</small>
          </div>
        </>
      )}
      {kind === "uni" && (
        <>
          <div className="uni-bubble bubble-a">Hey!</div>
          <div className="uni-bubble bubble-b">What's the plan?</div>
          <div className="uni-logo">U<span>·</span></div>
          <div className="uni-bottom">ONE CAMPUS.<br />ONE CONNECTED SPACE.</div>
        </>
      )}
      <span className="visual-index">PROJECT / {index}</span>
    </div>
  );
}

function ProjectCard({ p, delay }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panel = `details-${p.id}`;

  const tilt = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.classList.add("tilting");
    ref.current.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) scale(1.01)`;
  };
  const reset = () => {
    ref.current.classList.remove("tilting");
    ref.current.style.transform = "";
  };

  return (
    <Reveal as="div" delay={delay} className="project-wrap">
      <article className="project-card" ref={ref} onPointerMove={tilt} onPointerLeave={reset} data-hover>
        <Visual kind={p.visual} index={p.index} />
        <div className="project-info">
          <p className="project-type">{p.type.toUpperCase()}</p>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </div>
        <ul className="chips" aria-label="Technologies and themes">
          {p.tech.map((t) => <li key={t}>{t}</li>)}
        </ul>

        <button
          type="button"
          className="details-toggle"
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Hide details" : "Problem and features"} <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <div id={panel} className={`details ${open ? "open" : ""}`} hidden={!open}>
          <h4>Problem it solves</h4>
          <p>{p.problem}</p>
          <h4>Main features</h4>
          <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>

        <div className="project-links">
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer noopener">
              Live demo <Icon name="arrowUpRight" size={14} />
            </a>
          )}
          {p.video && (
            <a href={p.video} target="_blank" rel="noreferrer noopener">
              Watch video <Icon name="play" size={12} />
            </a>
          )}
          {p.repo ? (
            <a href={p.repo} target="_blank" rel="noreferrer noopener">
              Source <Icon name="github" size={14} />
            </a>
          ) : (
            <span className="link-placeholder" title="Add the repository URL in src/data/projects.js">
              [Repo link: add in projects.js]
            </span>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section className="section container" id="work" aria-labelledby="work-title">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">01 / SELECTED WORK</p>
          <h2 id="work-title">Ideas made<br /><span className="gradient-text">into things.</span></h2>
        </div>
        <p className="section-note">Three problems I wanted to solve: heat hotspots, phishing emails and campus communication.</p>
      </Reveal>
      <div className="project-grid">
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} delay={i * 90} />)}
      </div>
    </section>
  );
}
