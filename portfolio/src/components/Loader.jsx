import { useEffect, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function Loader() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(reduced ? "gone" : "show");

  useEffect(() => {
    if (reduced) return;
    const a = setTimeout(() => setPhase("leave"), 900);
    const b = setTimeout(() => setPhase("gone"), 1500);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [reduced]);

  if (phase === "gone") return null;
  return (
    <div className={`loader ${phase === "leave" ? "leave" : ""}`} aria-hidden="true">
      <span className="loader-mark">H.</span>
      <span className="loader-bar" />
    </div>
  );
}
