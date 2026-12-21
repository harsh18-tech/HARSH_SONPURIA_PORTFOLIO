import { useEffect, useRef } from "react";
import Button from "./Button";
import Icon from "./Icon";
import { personal } from "../data/personal";
import { useReducedMotion } from "../hooks/useReducedMotion";

// Splits text into per-letter spans so each can animate in with a stagger.
function Letters({ text, start = 0 }) {
  return (
    <>
      {[...text].map((ch, i) => (
        <span className="ch" style={{ "--i": start + i }} key={i} aria-hidden="true">
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const card = useRef(null);
  const reduced = useReducedMotion();

  // Tilt the profile card toward the pointer.
  useEffect(() => {
    if (reduced || !matchMedia("(pointer: fine)").matches) return;
    const move = (e) => {
      const mx = e.clientX / innerWidth - 0.5, my = e.clientY / innerHeight - 0.5;
      card.current?.style.setProperty("--ry", `${mx * 30}deg`);
      card.current?.style.setProperty("--rx", `${-my * 20}deg`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [reduced]);

  return (
    <section className="hero container" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="live-dot" /> THIRD-YEAR CSE STUDENT · BHOPAL
        </p>
        <h1 id="hero-title" aria-label={`${personal.name}, ${personal.role}`}>
          <span className="h1-line"><Letters text="Harsh" /></span>
          <span className="h1-line gradient-text"><Letters text="Sonpuria" start={5} /></span>
        </h1>
        <p className="hero-role">{personal.role}</p>
        <p className="hero-sub">{personal.intro}</p>
        <div className="hero-actions">
          <Button href="#work">
            Explore my work <Icon name="arrowDown" size={16} />
          </Button>
          <Button href="#contact" variant="ghost">
            Let's connect <Icon name="arrowUpRight" size={16} />
          </Button>
        </div>
        <div className="hero-links">
          <a href={personal.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub profile">
            <Icon name="github" size={20} /> GitHub
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn profile">
            <Icon name="linkedin" size={20} /> LinkedIn
          </a>
          <a href={personal.resume} download>
            <Icon name="download" size={18} /> Resume
          </a>
        </div>
      </div>

      <div className="hero-art">
        <div className="orbit orbit-one" aria-hidden="true" />
        <div className="orbit orbit-two" aria-hidden="true" />
        <div className="art-card" ref={card}>
          <span className="sticker">BUILD<br />THINGS<br />THAT MATTER ✳</span>
          {personal.profileImage ? (
            <img className="art-photo" src={personal.profileImage} alt={`Portrait of ${personal.name}`} width="310" height="390" />
          ) : (
            <div className="art-face" role="img" aria-label="Profile image placeholder">H<span>!</span></div>
          )}
          <div className="art-bottom">
            <span>FULL STACK<br />JAVA DEVELOPER</span>
            <span>2026<br />PORTFOLIO</span>
          </div>
        </div>
        <div className="floating-tag tag-code" aria-hidden="true">{`{"hello": "world"}`}</div>
        <div className="floating-tag tag-star" aria-hidden="true">✳</div>
        <p className="art-caption">{personal.tagline.toUpperCase().replace(". ", ".\n")}</p>
      </div>

      <a className="scroll-cue" href="#work"><span /> SCROLL TO EXPLORE</a>
    </section>
  );
}
