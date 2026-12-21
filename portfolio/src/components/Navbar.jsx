import { useEffect, useState } from "react";
import Icon from "./Icon";

const links = [
  ["work", "Work"],
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["github", "GitHub"],
];

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(([id]) => document.getElementById(id) && io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="nav-wrap">
      <nav className="nav container" aria-label="Main">
        <a className="brand" href="#home" aria-label="Harsh Sonpuria, home" onClick={close}>
          <span className="brand-mark">H.</span>
          <span className="brand-name">HARSH SONPURIA</span>
        </a>
        <div className={`nav-links ${open ? "open" : ""}`} id="nav-links">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={close} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={close}>
            Let's talk <Icon name="arrowUpRight" size={14} />
          </a>
        </div>
        <div className="nav-tools">
          <button
            className="icon-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>
    </header>
  );
}
