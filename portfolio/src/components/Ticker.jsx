import { tickerWords } from "../data/skills";

export default function Ticker() {
  const run = [...tickerWords, ...tickerWords, ...tickerWords, ...tickerWords];
  return (
    <section className="ticker" aria-label="Skills ticker" role="presentation">
      <div className="ticker-track" aria-hidden="true">
        {run.map((w, i) => <span key={i}>{w} ✳</span>)}
      </div>
    </section>
  );
}
