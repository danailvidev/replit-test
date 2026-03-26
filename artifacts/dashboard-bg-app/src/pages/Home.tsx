import { useEffect, useRef } from "react";

const PRIMARY = "#2af598";
const BG = "#0D1B2A";

function AnimatedCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.width;
    const H = () => canvas.height;

    const NODE_COUNT = 32;
    type Node = { x: number; y: number; vx: number; vy: number; r: number; alpha: number };
    let nodes: Node[] = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      r: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    type Line = { y: number; speed: number; width: number; alpha: number };
    const lines: Line[] = Array.from({ length: 5 }, (_, i) => ({
      y: (H() / 5) * i + Math.random() * 60,
      speed: 0.1 + Math.random() * 0.12,
      width: Math.random() * 0.5 + 0.2,
      alpha: 0.05 + Math.random() * 0.07,
    }));

    type Orb = { xRatio: number; yRatio: number; rRatio: number; phase: number; speed: number };
    const orbs: Orb[] = [
      { xRatio: 0.15, yRatio: 0.25, rRatio: 0.22, phase: 0, speed: 0.003 },
      { xRatio: 0.82, yRatio: 0.65, rRatio: 0.28, phase: Math.PI, speed: 0.002 },
      { xRatio: 0.5, yRatio: 0.85, rRatio: 0.18, phase: Math.PI / 2, speed: 0.0025 },
    ];

    let frame = 0;
    let raf: number;

    function draw() {
      frame++;
      const w = W(), h = H();
      ctx.clearRect(0, 0, w, h);

      orbs.forEach((o) => {
        o.phase += o.speed;
        const alpha = 0.045 + Math.sin(o.phase) * 0.02;
        const ox = o.xRatio * w, oy = o.yRatio * h, r = o.rRatio * Math.min(w, h);
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, r);
        grad.addColorStop(0, `rgba(42,245,152,${alpha})`);
        grad.addColorStop(1, "rgba(42,245,152,0)");
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      const LINK_DIST = Math.min(w, h) * 0.28;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.14;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(42,245,152,${alpha})`;
            ctx.lineWidth = 0.45;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(42,245,152,${n.alpha})`;
        ctx.fill();
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });

      lines.forEach((l) => {
        l.y += l.speed;
        if (l.y > h) l.y = -2;
        ctx.beginPath();
        ctx.moveTo(0, l.y);
        ctx.lineTo(w, l.y);
        ctx.strokeStyle = `rgba(42,245,152,${l.alpha})`;
        ctx.lineWidth = l.width;
        ctx.stroke();
      });

      const vAlpha = 0.04 + Math.sin(frame * 0.008) * 0.025;
      ctx.beginPath();
      ctx.moveTo(w * 0.72, 0);
      ctx.lineTo(w * 0.72, h);
      ctx.strokeStyle = `rgba(42,245,152,${vAlpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();

      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

export default function Home() {
  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{ background: BG, fontFamily: "system-ui, sans-serif" }}
    >
      {/* Layer 1: animated canvas */}
      <AnimatedCanvas />

      {/* Layer 2: subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(42,245,152,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(42,245,152,0.035) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Layer 3: ambient top glow */}
      <div
        className="absolute inset-x-0 top-0 h-64 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 60% at 30% 0%, rgba(42,245,152,0.07) 0%, transparent 100%)`,
        }}
      />

      {/* Layer 4: ambient bottom glow */}
      <div
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 70% 100%, rgba(42,245,152,0.06) 0%, transparent 100%)`,
        }}
      />

      {/* Corner accent marks */}
      {([
        { top: 16, left: 16 },
        { top: 16, right: 16 },
        { bottom: 16, left: 16 },
        { bottom: 16, right: 16 },
      ] as React.CSSProperties[]).map((pos, i) => {
        const isRight = "right" in pos;
        const isBottom = "bottom" in pos;
        return (
          <div key={i} className="absolute" style={pos}>
            <div style={{ width: 16, height: 1, background: "rgba(42,245,152,0.28)", transform: isRight ? "translateX(-100%)" : undefined }} />
            <div style={{ width: 1, height: 16, background: "rgba(42,245,152,0.28)", marginTop: isBottom ? -16 : 0, marginLeft: isRight ? 15 : 0 }} />
          </div>
        );
      })}

      {/* Centre label */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <p
          className="text-xs uppercase tracking-[0.3em]"
          style={{ color: "rgba(42,245,152,0.2)" }}
        >
          background · animation
        </p>
      </div>
    </div>
  );
}
