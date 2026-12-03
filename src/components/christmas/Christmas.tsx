import { useEffect, useMemo, useRef } from "react";
import { useTheme } from "next-themes";

/**
 * Weihnachtsdeko für Kanzleistelle24.
 * Erscheint automatisch vom 1. Dezember bis 6. Januar.
 * Zum Testen: ?weihnachten=1 (an) bzw. ?weihnachten=0 (aus).
 */
export function isChristmasSeason(date = new Date()): boolean {
  try {
    const p = new URLSearchParams(window.location.search).get("weihnachten");
    if (p === "1") return true;
    if (p === "0") return false;
  } catch {
    /* ignorieren */
  }
  const m = date.getMonth();
  const d = date.getDate();
  return m === 11 || (m === 0 && d <= 6);
}

export function useChristmas(): boolean {
  return useMemo(() => isChristmasSeason(), []);
}

/* ---------- Lichterkette oben in der Kopfzeile ---------- */
const BULB_COLORS = ["#ffd166", "#ef476f", "#5ee0a0", "#6cc4ff"];
const SPACING = 64;

export function FairyLights() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-5 overflow-hidden">
      <svg className="absolute inset-0 h-full w-full text-slate-400/70 dark:text-slate-500/70">
        <defs>
          <pattern id="k24-wire" width={SPACING} height="20" patternUnits="userSpaceOnUse">
            <path d={`M0 1 Q${SPACING / 2} 13 ${SPACING} 1`} fill="none" stroke="currentColor" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#k24-wire)" />
      </svg>
      {Array.from({ length: 45 }, (_, i) => (
        <span
          key={i}
          className="k24-bulb"
          style={
            {
              left: i * SPACING + SPACING / 2 - 3.5,
              "--c": BULB_COLORS[i % BULB_COLORS.length],
              animationDelay: `${((i * 0.73) % 2.6).toFixed(2)}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/* ---------- Weihnachtsmütze für das Logo ---------- */
export function SantaHat({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 44 36" className={className}>
      {/* Mütze */}
      <path d="M5 27 C6 16 13 5 26 4 C33 3.5 38 8 38.5 15 L34.5 15.5 C33.5 11.5 30.5 10 27.5 11 C22.5 13 21 20 22.5 27 Z" fill="#d62839" />
      <path d="M9 25 C11 17 16 9 24 7 C18 11 15 18 14.5 25 Z" fill="#ff5a6a" opacity="0.55" />
      {/* Fellrand */}
      <rect x="2" y="23.5" width="25" height="8" rx="4" fill="#ffffff" />
      <rect x="2" y="23.5" width="25" height="8" rx="4" fill="none" stroke="#d9e2ec" strokeWidth="0.8" />
      {/* Bommel */}
      <circle cx="37" cy="17.5" r="4.6" fill="#ffffff" />
      <circle cx="37" cy="17.5" r="4.6" fill="none" stroke="#d9e2ec" strokeWidth="0.8" />
    </svg>
  );
}

/* ---------- Leiser Schneefall über der Seite ---------- */
type Flake = { x: number; y: number; r: number; s: number; d: number; a: number };

export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const darkRef = useRef(resolvedTheme === "dark");
  darkRef.current = resolvedTheme === "dark";

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const make = (y?: number): Flake => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 1.2 + Math.random() * 2.3,
      s: 16 + Math.random() * 28,
      d: Math.random() * Math.PI * 2,
      a: 0.55 + Math.random() * 0.45,
    });
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(70, Math.round(w / 22));
      flakes = Array.from({ length: n }, () => make());
    };
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      const dark = darkRef.current;
      for (const f of flakes) {
        f.y += f.s * dt;
        f.d += dt * 0.8;
        f.x += Math.sin(f.d) * 14 * dt;
        if (f.y > h + 6) Object.assign(f, make(-6));
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (dark) {
          ctx.fillStyle = `rgba(255,255,255,${(f.a * 0.85).toFixed(2)})`;
          ctx.fill();
        } else {
          // auf hellem Grund: zarte, bläulich-graue Flocken
          ctx.fillStyle = `rgba(150,176,210,${(f.a * 0.55).toFixed(2)})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-40 h-screen w-screen" />;
}

/* ---------- Winterlandschaft am Seitenende ---------- */
function Fir({ x, s = 1, star = false }: { x: number; s?: number; star?: boolean }) {
  return (
    <g transform={`translate(${x} 116) scale(${s}) translate(0 -116)`}>
      <g>
        <rect x="-3" y="104" width="6" height="12" fill="#5b3b2a" />
        <path d="M0 40 L-26 80 L-14 80 L-32 106 L32 106 L14 80 L26 80 Z" fill="#2f6b4f" />
        <path d="M0 40 L-26 80 L-14 80 L-32 106 L0 106 Z" fill="#3c8562" />
        <path d="M0 40 L-12 58 L-5 55 L0 60 L5 55 L12 58 Z" fill="#ffffff" />
        <path d="M-20 80 L-8 77 L0 82 L8 77 L20 80 L14 80 L0 84 L-14 80 Z" fill="#ffffff" opacity="0.9" />
        {star && (
          <path
            className="k24-star"
            d="M0 26 L3 34 L11.5 34 L4.8 39 L7.3 47 L0 42 L-7.3 47 L-4.8 39 L-11.5 34 L-3 34 Z"
            fill="#ffd166"
          />
        )}
      </g>
    </g>
  );
}

function House({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* Rauch */}
      <g className="k24-smoke" fill="currentColor">
        <circle cx="18" cy="58" r="3" />
        <circle cx="21" cy="50" r="2.5" />
        <circle cx="17" cy="43" r="2" />
      </g>
      <rect x="13" y="62" width="9" height="16" fill="#6b3a3a" />
      <rect x="12" y="60" width="11" height="4" rx="1.5" fill="#ffffff" />
      <rect x="-20" y="84" width="48" height="30" fill="#8c3d3d" />
      <path d="M-26 86 L4 64 L34 86 Z" fill="#ffffff" />
      <path d="M-26 86 L4 64 L34 86 L30 88 L4 70 L-22 88 Z" fill="#e6edf5" />
      <rect x="-10" y="92" width="12" height="11" rx="1" fill="#ffd166" className="k24-window" />
      <rect x="10" y="96" width="10" height="18" rx="1" fill="#5a2b2b" />
    </g>
  );
}

export function WinterScene() {
  return (
    <div aria-hidden className="k24-winter pointer-events-none select-none">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="xMidYMax slice" className="block h-[90px] w-full md:h-[120px]">
        <path
          d="M0 92 C160 70 300 74 440 86 C600 100 720 72 880 70 C1040 68 1180 88 1300 82 C1370 79 1410 76 1440 74 L1440 120 L0 120 Z"
          fill="var(--k24-hill-back)"
        />
        <Fir x={150} s={0.8} />
        <Fir x={205} s={1.05} star />
        <Fir x={258} s={0.7} />
        <Fir x={580} s={0.75} />
        <Fir x={1210} s={0.85} />
        <Fir x={1265} s={0.65} />
        <Fir x={1365} s={0.9} />
        <path
          d="M0 104 C180 96 330 100 500 106 C660 111 800 98 980 100 C1150 102 1300 108 1440 100 L1440 120 L0 120 Z"
          fill="var(--k24-hill-front)"
        />
        <House x={760} />
        <Fir x={860} s={0.9} />
        <Fir x={905} s={0.6} />
        <Fir x={690} s={0.55} />
      </svg>
      {/* Platz für die Kontaktleiste unten auf dem Handy */}
      <div className="h-[88px] md:hidden" style={{ background: "var(--k24-hill-front)" }} />
    </div>
  );
}
