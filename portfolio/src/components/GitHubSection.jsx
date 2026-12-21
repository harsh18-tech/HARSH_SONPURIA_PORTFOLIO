import Reveal from "./Reveal";
import { personal } from "../data/personal";

export default function GitHubSection() {
  return (
    <section className="section container" id="github" aria-labelledby="gh-title">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">06 / CODE</p>
          <h2 id="gh-title">On<br /><span className="gradient-text">GitHub.</span></h2>
        </div>
        <p className="section-note">
          Featured work on this site is Nisarg, Threat Bye, and UniConnect.{" "}
          <a href={personal.github} target="_blank" rel="noreferrer noopener">Open my GitHub profile ↗</a>
        </p>
      </Reveal>
    </section>
  );
}
