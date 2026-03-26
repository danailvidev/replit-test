import { useEffect, useRef, useState } from "react";

const PRIMARY = "#2af598";
const BG = "#0D1B2A";

function AnimatedCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let W = canvas.width;
    let H = canvas.height;

    const NODE_COUNT = 28;
    type Node = { x: number; y: number; vx: number; vy: number; r: number; alpha: number };
    let nodes: Node[] = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.2 + 0.4,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    type Line = { y: number; speed: number; width: number; alpha: number };
    let lines: Line[] = Array.from({ length: 4 }, (_, i) => ({
      y: (H / 4) * i + Math.random() * 40,
      speed: 0.12 + Math.random() * 0.1,
      width: Math.random() * 0.6 + 0.2,
      alpha: 0.06 + Math.random() * 0.08,
    }));

    type Orb = { x: number; y: number; r: number; phase: number; speed: number };
    let orbs: Orb[] = [
      { x: W * 0.15, y: H * 0.25, r: 80, phase: 0, speed: 0.003 },
      { x: W * 0.82, y: H * 0.65, r: 100, phase: Math.PI, speed: 0.002 },
      { x: W * 0.5, y: H * 0.82, r: 70, phase: Math.PI / 2, speed: 0.0025 },
    ];

    let frame = 0;
    let raf: number;

    function resize() {
      W = canvas!.offsetWidth;
      H = canvas!.offsetHeight;
      canvas!.width = W;
      canvas!.height = H;
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.2 + 0.4,
        alpha: Math.random() * 0.5 + 0.2,
      }));
      lines = Array.from({ length: 4 }, (_, i) => ({
        y: (H / 4) * i + Math.random() * 40,
        speed: 0.12 + Math.random() * 0.1,
        width: Math.random() * 0.6 + 0.2,
        alpha: 0.06 + Math.random() * 0.08,
      }));
      orbs = [
        { x: W * 0.15, y: H * 0.25, r: 80, phase: 0, speed: 0.003 },
        { x: W * 0.82, y: H * 0.65, r: 100, phase: Math.PI, speed: 0.002 },
        { x: W * 0.5, y: H * 0.82, r: 70, phase: Math.PI / 2, speed: 0.0025 },
      ];
    }

    resize();
    window.addEventListener("resize", resize);

    function draw() {
      frame++;
      ctx.clearRect(0, 0, W, H);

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

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(42,245,152,${n.alpha})`;
        ctx.fill();
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });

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
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 1 }}
    />
  );
}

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

function CornerAccents() {
  const c = "rgba(42,245,152,0.25)";
  const size = 16;
  const thickness = 1;
  return (
    <>
      <div className="absolute" style={{ top: 12, left: 12, width: size, height: thickness, background: c }} />
      <div className="absolute" style={{ top: 12, left: 12, width: thickness, height: size, background: c }} />
      <div className="absolute" style={{ top: 12, right: 12, width: size, height: thickness, background: c }} />
      <div className="absolute" style={{ top: 12, right: 12, width: thickness, height: size, background: c }} />
      <div className="absolute" style={{ bottom: 12, left: 12, width: size, height: thickness, background: c }} />
      <div className="absolute" style={{ bottom: 12, left: 12, width: thickness, height: size, background: c }} />
      <div className="absolute" style={{ bottom: 12, right: 12, width: size, height: thickness, background: c }} />
      <div className="absolute" style={{ bottom: 12, right: 12, width: thickness, height: size, background: c }} />
    </>
  );
}

const recentAnalysis = [
  { name: "Whole Foods Cart", saving: "-$14.20", time: "2h ago" },
  { name: "Amazon Order", saving: "-$8.50", time: "Yesterday" },
  { name: "Target Basket", saving: "-$22.00", time: "2d ago" },
];

const glassCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(42,245,152,0.14)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  borderRadius: 16,
  padding: "16px",
};

const glassCardSoft: React.CSSProperties = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(42,245,152,0.10)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  borderRadius: 16,
  padding: "16px",
};

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div style={glassCard}>
      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: "0.1em", marginBottom: 6 }}>
        {label}
      </p>
      <p style={{ color: PRIMARY, fontSize: 32, fontWeight: 700, lineHeight: 1 }}>{value}</p>
      {sub && (
        <p style={{ color: "rgba(42,245,152,0.5)", fontSize: 12, marginTop: 6 }}>{sub}</p>
      )}
    </div>
  );
}

function SmallCard({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ ...glassCardSoft, flex: 1 }}>
      <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.08em", marginBottom: 8 }}>
        {label.toUpperCase()}
      </p>
      <p style={{ color: "#e8f6ff", fontSize: 22, fontWeight: 600 }}>{value}</p>
    </div>
  );
}

export default function Dashboard() {
  const [greeting, setGreeting] = useState("GOOD MORNING");

  useEffect(() => {
    const h = new Date().getHours();
    if (h >= 12 && h < 17) setGreeting("GOOD AFTERNOON");
    else if (h >= 17) setGreeting("GOOD EVENING");
    else setGreeting("GOOD MORNING");
  }, []);

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: BG,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div
        className="relative overflow-hidden"
        style={{
          width: "100%",
          maxWidth: 430,
          minHeight: "100dvh",
          background: BG,
          position: "relative",
        }}
      >
        {/* Animated layers */}
        <AnimatedCanvas />
        <GridOverlay />

        {/* Ambient gradients */}
        <div
          className="absolute inset-x-0 top-0 pointer-events-none"
          style={{
            height: 200,
            background: "radial-gradient(ellipse 70% 60% at 30% 0%, rgba(42,245,152,0.07) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 pointer-events-none"
          style={{
            height: 140,
            background: "radial-gradient(ellipse 80% 60% at 70% 100%, rgba(42,245,152,0.06) 0%, transparent 100%)",
          }}
        />

        <CornerAccents />

        {/* Content */}
        <div
          className="relative"
          style={{
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            padding: "20px 20px 32px",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4, paddingTop: 16 }}>
            <div>
              <p style={{ color: "rgba(42,245,152,0.55)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                {greeting}
              </p>
              <p style={{ color: "#e8f6ff", fontSize: 22, fontWeight: 600, marginTop: 2 }}>Dashboard</p>
            </div>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                background: "rgba(42,245,152,0.12)",
                border: "1px solid rgba(42,245,152,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 18 }}>🛒</span>
            </div>
          </div>

          {/* Total Saved */}
          <StatCard label="TOTAL SAVED" value="$248.50" sub="↑ 12% this month" />

          {/* Small stat cards */}
          <div style={{ display: "flex", gap: 12 }}>
            <SmallCard label="Items Scanned" value="142" />
            <SmallCard label="Alternatives" value="36" />
          </div>

          {/* Recent Analysis */}
          <div style={glassCardSoft}>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.1em", marginBottom: 12 }}>
              RECENT ANALYSIS
            </p>
            {recentAnalysis.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: i === 0 ? 0 : 12,
                  paddingBottom: i < recentAnalysis.length - 1 ? 12 : 0,
                  borderBottom: i < recentAnalysis.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}
              >
                <div>
                  <p style={{ color: "rgba(232,246,255,0.85)", fontSize: 14 }}>{item.name}</p>
                  <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: 2 }}>{item.time}</p>
                </div>
                <p style={{ color: PRIMARY, fontSize: 14, fontWeight: 500 }}>{item.saving}</p>
              </div>
            ))}
          </div>

          {/* AI Score */}
          <div
            style={{
              ...glassCardSoft,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, letterSpacing: "0.1em", marginBottom: 6 }}>
                AI SCORE
              </p>
              <p style={{ color: PRIMARY, fontSize: 22, fontWeight: 700 }}>94 / 100</p>
            </div>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                background: "rgba(42,245,152,0.12)",
                border: "1px solid rgba(42,245,152,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
              }}
            >
              🤖
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
