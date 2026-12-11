import { useEffect, useRef } from 'react';

interface Props {
  slug: string;
}

const META: Record<string, { midLabel: string; targetLabel: string; caption: string }> = {
  'datos-bi': {
    midLabel: 'Conciliación y modelo',
    targetLabel: 'Datos y BI',
    caption: 'Cifras unificadas y tableros vivos en tiempo real',
  },
  'software-medida': {
    midLabel: 'Arquitectura y APIs',
    targetLabel: 'Software a medida',
    caption: 'Plataformas rápidas diseñadas para su operación',
  },
  'automatizacion-rpa': {
    midLabel: 'Reglas y flujos',
    targetLabel: 'Automatización',
    caption: 'Procesos continuos sin doble digitación manual',
  },
  'ia-aplicada': {
    midLabel: 'Contexto privado',
    targetLabel: 'IA aplicada',
    caption: 'Asistentes y resúmenes sobre sus propios datos',
  },
};

// Draw an extruded 3D isometric diamond platform with top sheen and subtle rim
function drawIsoPlate(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  depth: number,
  isGold: boolean,
  glow: number
) {
  ctx.save();

  // Soft floor shadow
  const shadowGrad = ctx.createRadialGradient(cx, cy + depth + 10, 4, cx, cy + depth + 10, rx * 1.15);
  shadowGrad.addColorStop(0, isGold ? `rgba(212, 175, 55, ${(0.18 + glow * 0.14).toFixed(3)})` : 'rgba(86, 115, 163, 0.16)');
  shadowGrad.addColorStop(1, 'rgba(10, 15, 26, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy + depth + 10, rx * 1.15, ry * 1.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Left extruded wall
  ctx.beginPath();
  ctx.moveTo(cx - rx, cy);
  ctx.lineTo(cx, cy + ry);
  ctx.lineTo(cx, cy + ry + depth);
  ctx.lineTo(cx - rx, cy + depth);
  ctx.closePath();
  ctx.fillStyle = isGold ? 'rgba(26, 34, 52, 0.96)' : 'rgba(18, 25, 42, 0.95)';
  ctx.fill();
  ctx.strokeStyle = isGold ? 'rgba(212, 175, 55, 0.34)' : 'rgba(242, 245, 250, 0.12)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Right extruded wall
  ctx.beginPath();
  ctx.moveTo(cx + rx, cy);
  ctx.lineTo(cx, cy + ry);
  ctx.lineTo(cx, cy + ry + depth);
  ctx.lineTo(cx + rx, cy + depth);
  ctx.closePath();
  ctx.fillStyle = isGold ? 'rgba(18, 25, 40, 0.96)' : 'rgba(13, 19, 34, 0.95)';
  ctx.fill();
  ctx.stroke();

  // Top isometric diamond face
  ctx.beginPath();
  ctx.moveTo(cx, cy - ry);
  ctx.lineTo(cx + rx, cy);
  ctx.lineTo(cx, cy + ry);
  ctx.lineTo(cx - rx, cy);
  ctx.closePath();

  const topGrad = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
  if (isGold) {
    topGrad.addColorStop(0, 'rgba(38, 49, 74, 0.92)');
    topGrad.addColorStop(1, 'rgba(19, 27, 45, 0.94)');
  } else {
    topGrad.addColorStop(0, 'rgba(28, 39, 64, 0.92)');
    topGrad.addColorStop(1, 'rgba(15, 22, 38, 0.94)');
  }
  ctx.fillStyle = topGrad;
  ctx.fill();

  ctx.strokeStyle = isGold
    ? `rgba(228, 193, 88, ${(0.55 + glow * 0.4).toFixed(2)})`
    : `rgba(164, 192, 236, ${(0.28 + glow * 0.25).toFixed(2)})`;
  ctx.lineWidth = isGold ? 1.45 : 1.15;
  ctx.stroke();

  // Expanding isometric shockwave ripple when a beam arrives
  if (glow > 0.02) {
    const spread = 1 + (1 - glow) * 0.45;
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry * spread);
    ctx.lineTo(cx + rx * spread, cy);
    ctx.lineTo(cx, cy + ry * spread);
    ctx.lineTo(cx - rx * spread, cy);
    ctx.closePath();
    ctx.strokeStyle = isGold
      ? `rgba(236, 201, 92, ${(glow * 0.48).toFixed(3)})`
      : `rgba(146, 178, 228, ${(glow * 0.36).toFixed(3)})`;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  ctx.restore();
}

function drawWorkstationGlyph(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.strokeStyle = '#f2f5fa';
  ctx.lineWidth = 1.65;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Floating sleek display above top plate
  ctx.fillStyle = '#0d1322';
  ctx.beginPath();
  ctx.roundRect(cx - 19, cy - 26, 38, 24, 4);
  ctx.fill();
  ctx.stroke();

  // Subtle active screen line
  ctx.strokeStyle = '#e4c158';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - 11, cy - 11);
  ctx.lineTo(cx - 3, cy - 16);
  ctx.lineTo(cx + 3, cy - 13);
  ctx.lineTo(cx + 11, cy - 20);
  ctx.stroke();

  // Stand
  ctx.strokeStyle = '#aeb9ce';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 2);
  ctx.lineTo(cx, cy + 4);
  ctx.moveTo(cx - 8, cy + 4);
  ctx.lineTo(cx + 8, cy + 4);
  ctx.stroke();
  ctx.restore();
}

function drawTargetCenterpiece(
  ctx: CanvasRenderingContext2D,
  slug: string,
  cx: number,
  cy: number,
  now: number,
  reduced: boolean
) {
  ctx.save();
  const phase = reduced ? 0 : now / 1000;

  if (slug === 'datos-bi') {
    // 3D stacked database cylinder + softly breathing BI bars
    ctx.strokeStyle = '#e4c158';
    ctx.fillStyle = '#111828';
    ctx.lineWidth = 1.55;

    for (let i = 2; i >= 0; i--) {
      const y = cy - 6 - i * 9;
      ctx.beginPath();
      ctx.ellipse(cx - 10, y, 13, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Breathing analytical bars beside cylinder
    const heights = [12, 19, 26];
    heights.forEach((h, idx) => {
      const delta = reduced ? 0 : Math.sin(phase * 2.1 + idx * 0.9) * 3.5;
      const bh = h + delta;
      const bx = cx + 8 + idx * 7.5;
      ctx.fillStyle = idx === 2 ? '#ecc95c' : '#7ea2d9';
      ctx.beginPath();
      ctx.roundRect(bx, cy + 2 - bh, 4.5, bh, 1.5);
      ctx.fill();
    });
  } else if (slug === 'software-medida') {
    // Layered floating modular application window
    ctx.fillStyle = '#0d1322';
    ctx.strokeStyle = '#e4c158';
    ctx.lineWidth = 1.55;
    ctx.beginPath();
    ctx.roundRect(cx - 21, cy - 28, 42, 30, 5);
    ctx.fill();
    ctx.stroke();

    // Header divider
    ctx.strokeStyle = 'rgba(242,245,250,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 21, cy - 20);
    ctx.lineTo(cx + 21, cy - 20);
    ctx.stroke();

    // Animated modular blocks inside app window
    const pulse = reduced ? 0.8 : 0.55 + Math.sin(phase * 2.2) * 0.35;
    ctx.fillStyle = `rgba(228, 193, 88, ${pulse.toFixed(2)})`;
    ctx.beginPath();
    ctx.roundRect(cx - 15, cy - 16, 13, 12, 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(146, 178, 228, 0.55)';
    ctx.beginPath();
    ctx.roundRect(cx + 2, cy - 16, 13, 5, 1.5);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(cx + 2, cy - 9, 9, 5, 1.5);
    ctx.fill();
  } else if (slug === 'automatizacion-rpa') {
    // Rotating interlocking workflow rings
    ctx.translate(cx, cy - 12);
    ctx.rotate(reduced ? 0 : phase * 0.75);
    ctx.strokeStyle = '#e4c158';
    ctx.lineWidth = 1.75;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.arc(0, 0, 15, 0.25, Math.PI * 0.88);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 15, Math.PI + 0.25, Math.PI * 1.88);
    ctx.stroke();

    // Orbiting nodes
    for (const a of [0.25, Math.PI + 0.25]) {
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 15, Math.sin(a) * 15, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = '#ecc95c';
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#f2f5fa';
    ctx.fill();
  } else {
    // IA aplicada: geometric neural constellation + glowing 4-point star
    const nodes: [number, number][] = [
      [cx - 18, cy - 19],
      [cx + 18, cy - 19],
      [cx - 16, cy - 2],
      [cx + 16, cy - 2],
    ];
    ctx.strokeStyle = 'rgba(146, 178, 228, 0.45)';
    ctx.lineWidth = 1.1;
    for (const [nx, ny] of nodes) {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 12);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(nx, ny, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = '#92b2e4';
      ctx.fill();
    }

    const r = 11 + (reduced ? 0 : Math.sin(phase * 2.4) * 1.4);
    ctx.fillStyle = '#ecc95c';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 12 - r);
    ctx.quadraticCurveTo(cx, cy - 12, cx + r, cy - 12);
    ctx.quadraticCurveTo(cx, cy - 12, cx, cy - 12 + r);
    ctx.quadraticCurveTo(cx, cy - 12, cx - r, cy - 12);
    ctx.quadraticCurveTo(cx, cy - 12, cx, cy - 12 - r);
    ctx.fill();
  }

  ctx.restore();
}

export default function ServiceSignalCanvas({ slug }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const slugRef = useRef(slug);
  const morphFlashRef = useRef(1);

  useEffect(() => {
    slugRef.current = slug;
    morphFlashRef.current = 1;
  }, [slug]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 260;
    let height = 460;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let inView = true;
    let rafId = 0;

    // Interactive pointer parallax (-1..1)
    let targetPx = 0;
    let targetPy = 0;
    let px = 0;
    let py = 0;

    const CYCLE_MS = 4800;

    function resize() {
      const rect = container!.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    }

    function drawBeam(
      x0: number,
      y0: number,
      cx1: number,
      cy1: number,
      x1: number,
      y1: number,
      t: number,
      isGold: boolean
    ) {
      // Quadratic bezier helper
      const q = (u: number) => {
        const mu = 1 - u;
        return {
          x: mu * mu * x0 + 2 * mu * u * cx1 + u * u * x1,
          y: mu * mu * y0 + 2 * mu * u * cy1 + u * u * y1,
        };
      };

      const head = q(t);
      const tail = q(Math.max(0, t - 0.18));
      const grad = ctx!.createLinearGradient(tail.x, tail.y, head.x, head.y);
      if (isGold) {
        grad.addColorStop(0, 'rgba(212, 175, 55, 0)');
        grad.addColorStop(1, 'rgba(236, 201, 92, 0.95)');
      } else {
        grad.addColorStop(0, 'rgba(86, 115, 163, 0)');
        grad.addColorStop(1, 'rgba(164, 196, 242, 0.92)');
      }

      ctx!.beginPath();
      ctx!.moveTo(tail.x, tail.y);
      ctx!.lineTo(head.x, head.y);
      ctx!.strokeStyle = grad;
      ctx!.lineWidth = 2.6;
      ctx!.lineCap = 'round';
      ctx!.stroke();

      // Soft halo around beam head
      const halo = ctx!.createRadialGradient(head.x, head.y, 0.5, head.x, head.y, 9);
      halo.addColorStop(0, isGold ? 'rgba(236, 201, 92, 0.95)' : 'rgba(184, 212, 250, 0.9)');
      halo.addColorStop(1, 'rgba(236, 201, 92, 0)');
      ctx!.fillStyle = halo;
      ctx!.beginPath();
      ctx!.arc(head.x, head.y, 9, 0, Math.PI * 2);
      ctx!.fill();
    }

    function draw(now: number) {
      ctx!.clearRect(0, 0, width, height);

      // Smooth parallax easing
      px += (targetPx - px) * 0.08;
      py += (targetPy - py) * 0.08;

      if (morphFlashRef.current > 0) {
        morphFlashRef.current = Math.max(0, morphFlashRef.current - 0.025);
      }

      const cx = width * 0.5;
      const topY = height * 0.17 + py * -4;
      const midY = height * 0.50 + py * 2;
      const botY = height * 0.82 + py * 6;

      const plateRx = Math.min(76, width * 0.30);
      const plateRy = plateRx * 0.44;
      const floatOff = reduced ? 0 : Math.sin(now / 1400) * 3;

      const topX = cx + px * -5;
      const midX = cx + px * 2;
      const botX = cx + px * 7;

      // Subtle vertical guide conduits (3 paths: center + left/right arcs)
      const tracks = [
        { x0: topX, y0: topY + plateRy + 8, c1x: midX, c1y: (topY + midY) / 2, x1: midX, y1: midY - plateRy, gold: false, offset: 0.0 },
        { x0: topX - 18, y0: topY + plateRy, c1x: cx - plateRx * 0.92, c1y: (topY + midY) / 2, x1: midX - 18, y1: midY - plateRy * 0.6, gold: false, offset: 0.35 },
        { x0: midX, y0: midY + plateRy + 8, c1x: botX, c1y: (midY + botY) / 2, x1: botX, y1: botY - plateRy, gold: true, offset: 0.18 },
        { x0: midX + 18, y0: midY + plateRy, c1x: cx + plateRx * 0.92, c1y: (midY + botY) / 2, x1: botX + 18, y1: botY - plateRy * 0.6, gold: true, offset: 0.58 },
      ];

      for (const tr of tracks) {
        ctx!.beginPath();
        ctx!.moveTo(tr.x0, tr.y0);
        ctx!.quadraticCurveTo(tr.c1x, tr.c1y, tr.x1, tr.y1);
        ctx!.strokeStyle = tr.gold
          ? 'rgba(212, 175, 55, 0.22)'
          : 'rgba(130, 160, 212, 0.20)';
        ctx!.lineWidth = 1.15;
        ctx!.setLineDash([3, 5]);
        ctx!.stroke();
        ctx!.setLineDash([]);
      }

      const loopT = reduced ? 0.5 : (now % CYCLE_MS) / CYCLE_MS;
      let midGlow = 0;
      let botGlow = morphFlashRef.current;

      if (!reduced) {
        for (const tr of tracks) {
          const u = (loopT + tr.offset) % 1;
          drawBeam(tr.x0, tr.y0, tr.c1x, tr.c1y, tr.x1, tr.y1, u, tr.gold);
          if (!tr.gold && u > 0.84) midGlow = Math.max(midGlow, (u - 0.84) / 0.16);
          if (tr.gold && u > 0.84) botGlow = Math.max(botGlow, (u - 0.84) / 0.16);
        }
      }

      // 1. Top Isometric Platform: Workstation ("Su equipo")
      drawIsoPlate(ctx!, topX, topY + floatOff, plateRx * 0.92, plateRy * 0.92, 10, false, 0.15);
      drawWorkstationGlyph(ctx!, topX, topY + floatOff);

      ctx!.font = '600 11.5px "Satoshi", system-ui, sans-serif';
      ctx!.fillStyle = '#aeb9ce';
      ctx!.textAlign = 'center';
      ctx!.fillText('Su equipo', topX, topY - plateRy - 18);

      // 2. Middle Isometric Platform: Signum Processing Core
      drawIsoPlate(ctx!, midX, midY - floatOff * 0.6, plateRx * 0.84, plateRy * 0.84, 9, true, midGlow);

      // Subtle spinning orbital ellipse above middle plate
      ctx!.save();
      ctx!.beginPath();
      ctx!.ellipse(midX, midY - floatOff * 0.6 - 2, plateRx * 0.52, plateRy * 0.52, 0, 0, Math.PI * 2);
      ctx!.strokeStyle = 'rgba(228, 193, 88, 0.45)';
      ctx!.lineWidth = 1.1;
      ctx!.stroke();
      const orbitA = reduced ? 0.5 : (now / 2600) * Math.PI * 2;
      ctx!.beginPath();
      ctx!.arc(
        midX + Math.cos(orbitA) * plateRx * 0.52,
        midY - floatOff * 0.6 - 2 + Math.sin(orbitA) * plateRy * 0.52,
        2.6,
        0,
        Math.PI * 2
      );
      ctx!.fillStyle = '#ecc95c';
      ctx!.fill();
      ctx!.restore();

      const activeMeta = META[slugRef.current] ?? META['datos-bi'];
      ctx!.font = '500 11px "Satoshi", system-ui, sans-serif';
      ctx!.fillStyle = '#8896b0';
      ctx!.textAlign = 'center';
      ctx!.fillText(activeMeta.midLabel, midX, midY + plateRy + 26);

      // 3. Bottom Isometric Platform: Dynamic Service Centerpiece
      drawIsoPlate(ctx!, botX, botY + floatOff * 0.7, plateRx, plateRy, 12, true, botGlow);
      drawTargetCenterpiece(ctx!, slugRef.current, botX, botY + floatOff * 0.7, now, reduced);

      ctx!.font = '700 12.5px "Cabinet Grotesk", system-ui, sans-serif';
      ctx!.fillStyle = '#e4c158';
      ctx!.textAlign = 'center';
      ctx!.fillText(activeMeta.targetLabel, botX, botY + plateRy + 30);
    }

    function tick(now: number) {
      if (!inView) {
        rafId = 0;
        return;
      }
      draw(now);
      if (!reduced) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function startLoop() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetPx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (reduced) draw(performance.now());
    };

    const onLeave = () => {
      targetPx = 0;
      targetPy = 0;
      if (reduced) draw(performance.now());
    };

    container.addEventListener('pointermove', onMove);
    container.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) startLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      requestAnimationFrame(resize);
    });
    ro.observe(container);

    resize();
    startLoop();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const meta = META[slug] ?? META['datos-bi'];

  return (
    <div className="hidden lg:flex lg:flex-1 lg:flex-col rounded-[10px] border border-[rgba(242,245,250,0.10)] bg-[#0d1322] overflow-hidden">
      <div
        ref={containerRef}
        className="relative flex-1 min-h-[420px] w-full"
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          role="img"
          aria-label={`Arquitectura isométrica animada: Su equipo conectado a ${meta.targetLabel}`}
        />
      </div>
      <div className="border-t border-[rgba(242,245,250,0.08)] bg-[rgba(10,15,26,0.55)] px-4 py-3.5 text-center">
        <p className="text-[0.82rem] leading-snug text-[#aeb9ce]">
          {meta.caption}
        </p>
      </div>
    </div>
  );
}
