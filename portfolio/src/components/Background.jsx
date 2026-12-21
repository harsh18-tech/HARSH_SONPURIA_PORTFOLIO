import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

// Fixed canvas: drifting star field plus a rotating tesseract (4D cube) behind the hero.
export default function Background() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, mx = 0, my = 0, last = scrollY, raf = 0;

    const resize = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      canvas.width = W * d; canvas.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      if (reduced) draw(0);
    };

    const stars = Array.from({ length: innerWidth < 600 ? 80 : 200 }, () => ({
      x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random(),
    }));
    const points = Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].map((b) => ((i >> b) & 1 ? 1 : -1)));
    const rotate = (p, a, b, t) => {
      const c = Math.cos(t), s = Math.sin(t), u = p[a], v = p[b];
      p[a] = u * c - v * s; p[b] = u * s + v * c;
    };
    const ink = () => (document.documentElement.dataset.theme === "dark" ? "#f5f3f0" : "#111113");

    function draw(time) {
      const t = time / 1000;
      const speed = reduced ? 0 : 0.0015 + Math.min(Math.abs(scrollY - last) / 2500, 0.03);
      last = scrollY;
      ctx.clearRect(0, 0, W, H);
      const color = ink();

      ctx.fillStyle = color;
      for (const s of stars) {
        s.z -= speed;
        if (s.z <= 0.05) s.z = 1;
        const x = W / 2 + ((s.x / s.z) * W) / 2 - (mx * 30) / s.z;
        const y = H / 2 + ((s.y / s.z) * H) / 2 - (my * 30) / s.z;
        ctx.globalAlpha = (1 - s.z) * 0.7;
        ctx.fillRect(x, y, 2.5 * (1 - s.z), 2.5 * (1 - s.z));
      }

      const size = Math.min(W, H) * 0.3;
      const cx = W < 850 ? W / 2 : W * 0.73, cy = H * 0.52;
      const flat = points.map((pt) => {
        const p = [...pt];
        rotate(p, 0, 3, t * 0.5 + mx);
        rotate(p, 1, 2, t * 0.3 + my);
        rotate(p, 0, 2, t * 0.2);
        const w = 3 / (3.5 - p[3]);
        const z = 4 / (4.5 - p[2] * w);
        return [cx + p[0] * w * z * size, cy + p[1] * w * z * size];
      });
      ctx.globalAlpha = Math.max(0, 1 - scrollY / (H * 0.8)) * (W < 850 ? 0.07 : 0.18);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        for (let bit = 1; bit < 16; bit <<= 1) {
          if (i & bit) continue;
          ctx.moveTo(...flat[i]);
          ctx.lineTo(...flat[i | bit]);
        }
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      if (!reduced) raf = requestAnimationFrame(draw);
    }

    const onMove = (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    };
    resize();
    addEventListener("resize", resize);
    if (!reduced) addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="fx" aria-hidden="true" />;
}
