import { useEffect, useRef } from "react";

const PRIMARY = "#2af598";
const BG = "#0D1B2A";

// ── Tiny SVG canvas animation ─────────────────────────────────────────────
function AnimatedCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const W = canvas.width;
    const H = canvas.height;

    // Particles / nodes
    const NODE_COUNT = 28;
    type Node = { x: number; y: number; vx: number; vy: number; r: number; alpha: number };
    const nodes: Node[] = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.2 + 0.4,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    // Flowing horizontal scan lines
    type Line = { y: number; speed: number; width: number; alpha: number };
    const lines: Line[] = Array.from({ length: 4 }, (_, i) => ({
      y: (H / 4) * i + Math.random() * 40,
      speed: 0.12 + Math.random() * 0.1,
      width: Math.random() * 0.6 + 0.2,
      alpha: 0.06 + Math.random() * 0.08,
    }));

    // Glowing orbs
    type Orb = { x: number; y: number; r: number; phase: number; speed: number };
    const orbs: Orb[] = [
      { x: W * 0.15, y: H * 0.25, r: 80, phase: 0, speed: 0.003 },
      { x: W * 0.82, y: H * 0.65, r: 100, phase: Math.PI, speed: 0.002 },
      { x: W * 0.5, y: H * 0.82, r: 70, phase: Math.PI / 2, speed: 0.0025 },
    ];

    let frame = 0;
    let raf: number;

    function draw() {
      frame++;
      ctx.clearRect(0, 0, W, H);

      // — Orbs —
      orbs.forEach((o) => {
        o.phase += o.speed;
        const alpha = 0.04 + Math.sin(o.phase) * 0.02;
        const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        grad.addColorStop(0, `rgba(42,245,152,${alpha})`);
        grad.addColorStop(1, "rgba(42,245,152,0)");
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      // — Mesh connections —
      const LINK_DIST = 100;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.12;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(42,245,152,${alpha})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }

      // — Nodes —
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(42,245,152,${n.alpha})`;
        ctx.fill();

        // Update
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });

      // — Scan lines (very thin) —
      lines.forEach((l) => {
        l.y += l.speed;
        if (l.y > H) l.y = -2;
        ctx.beginPath();
        ctx.moveTo(0, l.y);
        ctx.lineTo(W, l.y);
        ctx.strokeStyle = `rgba(42,245,152,${l.alpha})`;
        ctx.lineWidth = l.width;
        ctx.stroke();
      });

      // — Vertical accent line (breathing) —
      const vAlpha = 0.04 + Math.sin(frame * 0.008) * 0.025;
      ctx.beginPath();
      ctx.moveTo(W * 0.72, 0);
      ctx.lineTo(W * 0.72, H);
      ctx.strokeStyle = `rgba(42,245,152,${vAlpha})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();

      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={390}
      height={844}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 1 }}
    />
  );
}

// ── Subtle CSS-only grid overlay ─────────────────────────────────────────
function GridOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(rgba(42,245,152,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(42,245,152,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    />
  );
}

// ── Corner accent marks ───────────────────────────────────────────────────
function CornerAccents() {
  const c = "rgba(42,245,152,0.25)";
  const size = 16;
  const thickness = 1;
  return (
    <>
      {/* Top-left */}
      <div className="absolute" style={{ top: 12, left: 12, width: size, height: thickness, background: c }} />
      <div className="absolute" style={{ top: 12, left: 12, width: thickness, height: size, background: c }} />
      {/* Top-right */}
      <div className="absolute" style={{ top: 12, right: 12, width: size, height: thickness, background: c }} />
      <div className="absolute" style={{ top: 12, right: 12, width: thickness, height: size, background: c }} />
      {/* Bottom-left */}
      <div className="absolute" style={{ bottom: 12, left: 12, width: size, height: thickness, background: c }} />
      <div className="absolute" style={{ bottom: 12, left: 12, width: thickness, height: size, background: c }} />
      {/* Bottom-right */}
      <div className="absolute" style={{ bottom: 12, right: 12, width: size, height: thickness, background: c }} />
      <div className="absolute" style={{ bottom: 12, right: 12, width: thickness, height: size, background: c }} />
    </>
  );
}

// ── Placeholder widget cards (to show background context) ─────────────────
function Widgets() {
  return (
    <div className="absolute inset-0 flex flex-col gap-3 p-5 pt-14 z-10 pointer-events-none">
      {/* Top header */}
      <div className="flex items-center justify-between mb-1">
        <div>
          <p className="text-xs" style={{ color: "rgba(42,245,152,0.55)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Good morning
          </p>
          <p className="text-lg font-semibold" style={{ color: "#e8f6ff", fontFamily: "system-ui" }}>
            Dashboard
          </p>
        </div>
        <div className="w-9 h-9 rounded-full" style={{ background: "rgba(42,245,152,0.12)", border: "1px solid rgba(42,245,152,0.25)" }} />
      </div>

      {/* Main stat card */}
      <div
        className="rounded-2xl p-4"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(42,245,152,0.14)",
          backdropFilter: "blur(16px)",
        }}
      >
        <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em" }}>
          TOTAL SAVED
        </p>
        <p className="text-3xl font-bold" style={{ color: PRIMARY, fontFamily: "system-ui" }}>
          $248.50
        </p>
        <p className="text-xs mt-1" style={{ color: "rgba(42,245,152,0.5)" }}>
          ↑ 12% this month
        </p>
      </div>

      {/* Two small cards */}
      <div className="flex gap-3">
        {[
          { label: "Items Scanned", val: "142" },
          { label: "Alternatives", val: "36" },
        ].map((c, i) => (
          <div
            key={i}
            className="flex-1 rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(42,245,152,0.1)",
              backdropFilter: "blur(12px)",
            }}
          >
            <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em" }}>
              {c.label.toUpperCase()}
            </p>
            <p className="text-xl font-semibold" style={{ color: "#e8f6ff", fontFamily: "system-ui" }}>
              {c.val}
            </p>
          </div>
        ))}
      </div>

      {/* Recent activity list */}
      <div
        className="rounded-2xl p-4"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(42,245,152,0.1)",
          backdropFilter: "blur(12px)",
        }}
      >
        <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em" }}>
          RECENT ANALYSIS
        </p>
        {[
          { name: "Whole Foods Cart", saving: "–$14.20", time: "2h ago" },
          { name: "Amazon Order", saving: "–$8.50", time: "Yesterday" },
          { name: "Target Basket", saving: "–$22.00", time: "2d ago" },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between py-2" style={{ borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
            <div>
              <p className="text-sm" style={{ color: "rgba(232,246,255,0.85)", fontFamily: "system-ui" }}>
                {item.name}
              </p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{item.time}</p>
            </div>
            <p className="text-sm font-medium" style={{ color: PRIMARY }}>
              {item.saving}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        className="rounded-2xl p-4 flex items-center justify-between"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(42,245,152,0.1)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div>
          <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em" }}>AI SCORE</p>
          <p className="text-xl font-bold" style={{ color: PRIMARY }}>94 / 100</p>
        </div>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: "rgba(42,245,152,0.12)", border: "1px solid rgba(42,245,152,0.3)" }}
        >
          <span style={{ fontSize: 20 }}>🤖</span>
        </div>
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────
export function DashboardBackground() {
  return (
    <div
      className="relative overflow-hidden"
      style={{ width: 390, height: 844, background: BG, fontFamily: "system-ui, sans-serif" }}
    >
      {/* Layer 1: animated canvas */}
      <AnimatedCanvas />

      {/* Layer 2: subtle grid */}
      <GridOverlay />

      {/* Layer 3: top ambient gradient */}
      <div
        className="absolute inset-x-0 top-0 h-48 pointer-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 30% 0%, rgba(42,245,152,0.07) 0%, transparent 100%)`,
        }}
      />

      {/* Layer 4: bottom ambient gradient */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 70% 100%, rgba(42,245,152,0.06) 0%, transparent 100%)`,
        }}
      />

      {/* Layer 5: corner accents */}
      <CornerAccents />

      {/* Layer 6: widget cards (foreground) */}
      <Widgets />
    </div>
  );
}
