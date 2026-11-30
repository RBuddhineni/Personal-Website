import { useEffect, useRef } from "react";

// Full-viewport particle field that stays fixed behind every page.
// Particles live in viewport coordinates, so the cursor pushes them around
// no matter how far down the page you've scrolled. Click to send a shockwave.
export default function InteractiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999, active: false };
    let particles = [];
    let w = 0, h = 0, dpr = 1, raf = 0;

    const RADIUS = 160;   // cursor influence
    const LINK = 125;     // particle-to-particle line distance

    const seed = () => {
      const count = Math.round(Math.min(90, Math.max(35, (w * h) / 22000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        drift: { x: (Math.random() - 0.5) * 0.35, y: (Math.random() - 0.5) * 0.35 },
        r: Math.random() * 2.6 + 1.6,
      }));
    };

    const resize = () => {
      const prevW = w, prevH = h;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length) seed();
      else particles.forEach((p) => { p.x *= w / prevW; p.y *= h / prevH; });
    };

    const onMove = (e) => {
      const pt = e.touches ? e.touches[0] : e;
      mouse.x = pt.clientX;
      mouse.y = pt.clientY;
      mouse.active = true;
    };
    const onLeave = () => { mouse.active = false; mouse.x = mouse.y = -9999; };
    const onClick = (e) => {
      particles.forEach((p) => {
        const dx = p.x - e.clientX, dy = p.y - e.clientY;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 320) {
          const f = (1 - d / 320) * 9;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
      });
    };

    const step = () => {
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (mouse.active) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < RADIUS) {
            const f = (1 - d / RADIUS) * 1.1;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        // ease back toward a gentle drift
        p.vx += (p.drift.x - p.vx) * 0.04;
        p.vy += (p.drift.y - p.vy) * 0.04;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      }

      // lines between nearby particles
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(124, 108, 240, ${0.38 * (1 - Math.sqrt(d2) / LINK)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        // faint threads to the cursor
        if (mouse.active) {
          const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (d < RADIUS * 1.4) {
            ctx.strokeStyle = `rgba(255, 203, 5, ${0.22 * (1 - d / (RADIUS * 1.4))})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = "rgba(255, 203, 5, 0.75)";
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) raf = requestAnimationFrame(step);
    };

    resize();
    step();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchend", onLeave);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onLeave);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />;
}
