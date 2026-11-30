import { useEffect, useRef } from 'react';
import { useFocus } from '../context/useFocus';
import { useMotionMode } from '../hooks/useMotionMode';

const HUBS = [
  'React', 'Node.js', 'MongoDB', 'Flutter', 'Firebase', 'PostgreSQL',
  'Rust', 'Tauri', 'TypeScript', 'Python', 'Docker', 'Git',
];
const DOT_COUNT = 34;
const LINK_DIST = 150;
const MOUSE_R = 150;
const TAU = Math.PI * 2;

// eslint-disable-next-line react-refresh/only-export-components
export const normTech = (s) =>
  String(s).toLowerCase().replace(/[.\s-]/g, '').replace(/js$/, '');

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// eslint-disable-next-line react-refresh/only-export-components
export function buildNodes() {
  const rnd = mulberry32(20261130);
  const nodes = [];
  const place = (minDist, xMin, xMax) => {
    for (let k = 0; k < 120; k += 1) {
      const nx = xMin + rnd() * (xMax - xMin);
      const ny = 0.06 + rnd() * 0.88;
      if (nodes.every((n) => Math.hypot((n.nx - nx) * 1.6, n.ny - ny) > minDist)) {
        return { nx, ny };
      }
    }
    return { nx: xMin + rnd() * (xMax - xMin), ny: 0.06 + rnd() * 0.88 };
  };
  HUBS.forEach((label) => {
    const { nx, ny } = place(0.17, 0.32, 0.84);
    nodes.push({
      nx, ny, label, hub: true, key: normTech(label),
      phase: rnd() * TAU, speed: 0.35 + rnd() * 0.35, amp: 8 + rnd() * 10, ox: 0, oy: 0,
    });
  });
  for (let i = 0; i < DOT_COUNT; i += 1) {
    const { nx, ny } = place(0.07, 0.2, 1);
    nodes.push({
      nx, ny, label: '', hub: false, key: '',
      phase: rnd() * TAU, speed: 0.3 + rnd() * 0.4, amp: 5 + rnd() * 8, ox: 0, oy: 0,
    });
  }
  return nodes;
}

function readAccent() {
  const raw =
    getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#5EEAD4';
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(raw);
  return m
    ? `${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)}`
    : '94,234,212';
}

/**
 * Hero background: a living "stack graph". Labelled hubs (my tech) + small dots drift slowly,
 * connect with hairlines and gently move away from the cursor. Hovering a "Now building" row
 * (graphHighlight) lights up that project's technologies and joins them with accent lines.
 */
export default function StackGraph() {
  const { introDone, graphHighlight } = useFocus();
  const full = useMotionMode() === 'full';
  const canvasRef = useRef(null);
  const live = useRef({ introDone: false, full: true, highlight: new Set() });

  useEffect(() => {
    live.current = {
      introDone,
      full,
      highlight: new Set((graphHighlight || []).map(normTech)),
    };
  }, [introDone, full, graphHighlight]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const nodes = buildNodes();
    const accent = readAccent();
    const mouse = { x: -9999, y: -9999 };
    let W = 0;
    let H = 0;
    let raf = 0;
    let last = 0;
    let reveal = 0;
    let visible = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now) => {
      const { introDone: done, full: motion, highlight } = live.current;
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      const target = done ? 1 : 0;
      reveal = motion ? reveal + (target - reveal) * (1 - Math.exp(-dt / 500)) : target;

      ctx.clearRect(0, 0, W, H);
      const t = motion ? now * 0.001 : 0;
      const hlOn = highlight.size > 0;

      const pts = nodes.map((n) => {
        const bx = n.nx * W + Math.sin(t * n.speed + n.phase) * n.amp;
        const by = n.ny * H + Math.cos(t * n.speed * 0.9 + n.phase) * n.amp;
        let tx = 0;
        let ty = 0;
        if (motion) {
          const dx = bx - mouse.x;
          const dy = by - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_R && d > 0.01) {
            const f = (1 - d / MOUSE_R) ** 2 * 38;
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }
        n.ox += (tx - n.ox) * 0.09;
        n.oy += (ty - n.oy) * 0.09;
        return { x: bx + n.ox, y: by + n.oy, n, lit: hlOn && n.hub && highlight.has(n.key) };
      });

      // Hairlines between neighbours
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i += 1) {
        for (let j = i + 1; j < pts.length; j += 1) {
          const a = pts[i];
          const b = pts[j];
          const both = a.n.hub && b.n.hub;
          const reach = both ? LINK_DIST * 1.5 : LINK_DIST;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > reach) continue;
          let alpha = (1 - d / reach) * (both ? 0.2 : 0.1);
          let col = '255,255,255';
          if (hlOn) {
            if (a.lit || b.lit) {
              col = accent;
              alpha *= 1.8;
            } else {
              alpha *= 0.4;
            }
          }
          ctx.strokeStyle = `rgba(${col},${alpha * reveal})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Join the lit hubs together (the "constellation" of the hovered project)
      if (hlOn) {
        const lit = pts.filter((p) => p.lit);
        ctx.strokeStyle = `rgba(${accent},${0.38 * reveal})`;
        for (let i = 0; i < lit.length; i += 1) {
          for (let j = i + 1; j < lit.length; j += 1) {
            ctx.beginPath();
            ctx.moveTo(lit[i].x, lit[i].y);
            ctx.lineTo(lit[j].x, lit[j].y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      ctx.font = '11px "JetBrains Mono", ui-monospace, monospace';
      ctx.textBaseline = 'middle';
      pts.forEach(({ x, y, n, lit }) => {
        const dim = hlOn && !lit ? 0.35 : 1;
        if (n.hub) {
          ctx.beginPath();
          ctx.arc(x, y, lit ? 12 : 9, 0, TAU);
          ctx.strokeStyle = `rgba(${accent},${(lit ? 0.55 : 0.18) * reveal * dim})`;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, y, lit ? 4.6 : 3.2, 0, TAU);
          ctx.fillStyle = `rgba(${accent},${(lit ? 1 : 0.85) * reveal * dim})`;
          ctx.fill();
          ctx.fillStyle = lit
            ? `rgba(237,239,242,${reveal})`
            : `rgba(163,170,181,${0.62 * reveal * dim})`;
          ctx.fillText(n.label, x + 15, y + 0.5);
        } else {
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, TAU);
          ctx.fillStyle = `rgba(255,255,255,${0.32 * reveal * dim})`;
          ctx.fill();
        }
      });
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      frame(now);
    };
    const start = () => {
      if (!raf && visible && !document.hidden) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    const ro = new ResizeObserver(resize);

    resize();
    io.observe(canvas);
    ro.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hidden md:block"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 30%, #000 55%)',
        maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 30%, #000 55%)',
      }}
    />
  );
}
