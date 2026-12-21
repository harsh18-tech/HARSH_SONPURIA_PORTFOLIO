import { useEffect, useState } from "react";
import Icon from "./Icon";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setPct(max > 0 ? scrollY / max : 0);
      setShow(scrollY > 600);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${pct})` }} aria-hidden="true" />
      <button
        type="button"
        className={`to-top ${show ? "show" : ""}`}
        aria-label="Back to top"
        tabIndex={show ? 0 : -1}
        onClick={() => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      >
        <Icon name="arrowUp" />
      </button>
    </>
  );
}
