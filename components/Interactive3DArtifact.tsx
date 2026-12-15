'use client';

import { useEffect, useRef, useState } from 'react';

export type ArtifactVariant =
  | 'cube-matrix'
  | 'topography'
  | 'polyhedron'
  | 'orbital-rings'
  | 'signal-torus';

type Point3D = [number, number, number];
type Edge = [number, number, boolean?]; // third flag = accent highlight

type Geometry = {
  vertices: Point3D[];
  edges: Edge[];
  accentVertices: number[];
};

const VARIANT_META: Record<
  ArtifactVariant,
  { code: string; label: string; hint: string }
> = {
  'cube-matrix': {
    code: '3D / 00',
    label: 'Nested Gyro-Cube',
    hint: 'Drag or use arrow keys to rotate',
  },
  topography: {
    code: '3D / 01',
    label: 'Spatial Elevation Mesh',
    hint: 'Drag or use arrow keys to inspect terrain',
  },
  polyhedron: {
    code: '3D / 02',
    label: 'System Node Icosahedron',
    hint: 'Drag or use arrow keys to orbit',
  },
  'orbital-rings': {
    code: '3D / 03',
    label: 'Chronometer Gimbal',
    hint: 'Drag or use arrow keys to tilt rings',
  },
  'signal-torus': {
    code: '3D / 04',
    label: 'Transmission Torus',
    hint: 'Drag or use arrow keys to orient',
  },
};

function buildGeometry(variant: ArtifactVariant): Geometry {
  if (variant === 'cube-matrix') {
    const s = 1.05;
    const inner = 0.56;
    const vertices: Point3D[] = [
      // Outer cube (0..7)
      [-s, -s, -s],
      [s, -s, -s],
      [s, s, -s],
      [-s, s, -s],
      [-s, -s, s],
      [s, -s, s],
      [s, s, s],
      [-s, s, s],
      // Inner octahedron (8..13)
      [0, -inner * 1.45, 0],
      [0, inner * 1.45, 0],
      [-inner * 1.45, 0, 0],
      [inner * 1.45, 0, 0],
      [0, 0, -inner * 1.45],
      [0, 0, inner * 1.45],
    ];
    const edges: Edge[] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
      // Inner octahedron in amber accent
      [8, 10, true], [8, 11, true], [8, 12, true], [8, 13, true],
      [9, 10, true], [9, 11, true], [9, 12, true], [9, 13, true],
      [10, 12, true], [12, 11, true], [11, 13, true], [13, 10, true],
    ];
    return { vertices, edges, accentVertices: [8, 9, 10, 11, 12, 13] };
  }

  if (variant === 'topography') {
    const n = 7;
    const span = 2.2;
    const vertices: Point3D[] = [];
    const edges: Edge[] = [];
    const accentVertices: number[] = [];

    for (let row = 0; row < n; row++) {
      for (let col = 0; col < n; col++) {
        const x = (col / (n - 1) - 0.5) * span;
        const z = (row / (n - 1) - 0.5) * span;
        const dist = Math.hypot(x * 1.15, z * 1.15);
        const y =
          -0.68 * Math.exp(-dist * dist * 1.55) +
          0.16 * Math.sin(x * 3.1) * Math.cos(z * 2.8) +
          0.22;
        const idx = vertices.length;
        vertices.push([x, y, z]);
        if (y < -0.18) {
          accentVertices.push(idx);
        }
      }
    }

    for (let row = 0; row < n; row++) {
      for (let col = 0; col < n; col++) {
        const idx = row * n + col;
        const isPeak = accentVertices.includes(idx);
        if (col < n - 1) {
          edges.push([idx, idx + 1, isPeak && accentVertices.includes(idx + 1)]);
        }
        if (row < n - 1) {
          edges.push([idx, idx + n, isPeak && accentVertices.includes(idx + n)]);
        }
      }
    }
    return { vertices, edges, accentVertices };
  }

  if (variant === 'polyhedron') {
    const phi = (1 + Math.sqrt(5)) / 2;
    const raw: Point3D[] = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const scale = 0.78;
    const vertices: Point3D[] = raw.map(([x, y, z]) => [
      x * scale,
      y * scale,
      z * scale,
    ]);
    const edges: Edge[] = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const d = Math.hypot(
          vertices[i][0] - vertices[j][0],
          vertices[i][1] - vertices[j][1],
          vertices[i][2] - vertices[j][2],
        );
        if (d < 2.05 * scale) {
          edges.push([i, j, i < 4 && j < 6]);
        }
      }
    }
    return { vertices, edges, accentVertices: [0, 1, 4, 5, 8, 9] };
  }

  if (variant === 'orbital-rings') {
    const vertices: Point3D[] = [];
    const edges: Edge[] = [];
    const accentVertices: number[] = [];
    const ringConfigs = [
      { r: 1.38, segs: 32, tiltX: 0, tiltZ: 0, accent: false },
      { r: 1.06, segs: 28, tiltX: Math.PI / 3, tiltZ: 0.45, accent: true },
      { r: 0.72, segs: 24, tiltX: -Math.PI / 3, tiltZ: -0.6, accent: false },
    ];

    for (const ring of ringConfigs) {
      const start = vertices.length;
      const cosX = Math.cos(ring.tiltX);
      const sinX = Math.sin(ring.tiltX);
      const cosZ = Math.cos(ring.tiltZ);
      const sinZ = Math.sin(ring.tiltZ);

      for (let i = 0; i < ring.segs; i++) {
        const a = (i / ring.segs) * Math.PI * 2;
        const x0 = Math.cos(a) * ring.r;
        const y0 = Math.sin(a) * ring.r;
        const z0 = 0;
        // Tilt around X then Z
        const y1 = y0 * cosX - z0 * sinX;
        const z1 = y0 * sinX + z0 * cosX;
        const x2 = x0 * cosZ - y1 * sinZ;
        const y2 = x0 * sinZ + y1 * cosZ;
        const idx = vertices.length;
        vertices.push([x2, y2, z1]);
        if (i % 8 === 0) accentVertices.push(idx);
      }
      for (let i = 0; i < ring.segs; i++) {
        edges.push([start + i, start + ((i + 1) % ring.segs), ring.accent]);
      }
    }
    return { vertices, edges, accentVertices };
  }

  // signal-torus
  const vertices: Point3D[] = [];
  const edges: Edge[] = [];
  const accentVertices: number[] = [];
  const majorSegs = 20;
  const minorSegs = 10;
  const R = 1.02;
  const r = 0.4;

  for (let i = 0; i < majorSegs; i++) {
    const u = (i / majorSegs) * Math.PI * 2;
    const cosU = Math.cos(u);
    const sinU = Math.sin(u);
    for (let j = 0; j < minorSegs; j++) {
      const v = (j / minorSegs) * Math.PI * 2;
      const cosV = Math.cos(v);
      const sinV = Math.sin(v);
      const x = (R + r * cosV) * cosU;
      const y = r * sinV;
      const z = (R + r * cosV) * sinU;
      const idx = vertices.length;
      vertices.push([x, y, z]);
      if (j === 0 && i % 4 === 0) accentVertices.push(idx);
    }
  }

  for (let i = 0; i < majorSegs; i++) {
    for (let j = 0; j < minorSegs; j++) {
      const curr = i * minorSegs + j;
      const nextMajor = ((i + 1) % majorSegs) * minorSegs + j;
      const nextMinor = i * minorSegs + ((j + 1) % minorSegs);
      edges.push([curr, nextMajor, j === 0]);
      if (i % 2 === 0) {
        edges.push([curr, nextMinor, false]);
      }
    }
  }
  return { vertices, edges, accentVertices };
}

type Interactive3DArtifactProps = {
  variant: ArtifactVariant;
  className?: string;
  compact?: boolean;
};

export default function Interactive3DArtifact({
  variant,
  className = '',
  compact = false,
}: Interactive3DArtifactProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const rotationRef = useRef({ rx: 0.48, ry: 0.65 });
  const velocityRef = useRef({ vx: 0, vy: 0 });
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const pausedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setPaused(true);
        pausedRef.current = true;
      }
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = stageRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const geometry = buildGeometry(variant);
    let rafId = 0;
    let width = 300;
    let height = 240;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(160, Math.floor(rect.width));
      height = Math.max(160, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const renderFrame = () => {
      if (!draggingRef.current) {
        if (!pausedRef.current) {
          rotationRef.current.ry += 0.0065;
          rotationRef.current.rx += 0.0022;
        }
        rotationRef.current.rx += velocityRef.current.vx;
        rotationRef.current.ry += velocityRef.current.vy;
        velocityRef.current.vx *= 0.92;
        velocityRef.current.vy *= 0.92;
      }

      ctx.clearRect(0, 0, width, height);

      const { rx, ry } = rotationRef.current;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const fov = Math.min(width, height) * 1.15;
      const viewerZ = 4.1;
      const cx = width / 2;
      const cy = height / 2;

      const projected: { x: number; y: number; z: number }[] =
        geometry.vertices.map(([vx, vy, vz]) => {
          // Rotate Y
          const x1 = vx * cosY - vz * sinY;
          const z1 = vx * sinY + vz * cosY;
          // Rotate X
          const y2 = vy * cosX - z1 * sinX;
          const z2 = vy * sinX + z1 * cosX;

          const perspective = fov / (viewerZ - z2);
          return {
            x: cx + x1 * perspective,
            y: cy + y2 * perspective,
            z: z2,
          };
        });

      // Draw subtle architectural crosshair reference behind geometry
      ctx.strokeStyle = 'rgba(255, 239, 239, 0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 12);
      ctx.lineTo(cx, height - 12);
      ctx.moveTo(12, cy);
      ctx.lineTo(width - 12, cy);
      ctx.stroke();

      // Depth-sort edges back-to-front
      const sortedEdges = geometry.edges
        .map(([a, b, isAccent]) => ({
          a,
          b,
          isAccent: Boolean(isAccent),
          depth: (projected[a].z + projected[b].z) * 0.5,
        }))
        .sort((e1, e2) => e1.depth - e2.depth);

      for (const edge of sortedEdges) {
        const p1 = projected[edge.a];
        const p2 = projected[edge.b];
        const depthAlpha = Math.max(0.22, Math.min(0.95, (edge.depth + 1.8) / 3.2));

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        if (edge.isAccent) {
          ctx.strokeStyle = `rgba(254, 205, 0, ${Math.max(0.45, depthAlpha)})`;
          ctx.lineWidth = 1.6;
        } else {
          ctx.strokeStyle = `rgba(255, 239, 239, ${depthAlpha * 0.72})`;
          ctx.lineWidth = 1.1;
        }
        ctx.stroke();
      }

      // Draw accent vertex markers
      for (const vIdx of geometry.accentVertices) {
        const p = projected[vIdx];
        if (!p) continue;
        const size = p.z > 0 ? 3 : 2;
        ctx.fillStyle = '#FECD00';
        ctx.fillRect(p.x - size, p.y - size, size * 2, size * 2);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [variant]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = event.clientX - lastPointerRef.current.x;
    const dy = event.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
    rotationRef.current.ry += dx * 0.011;
    rotationRef.current.rx += dy * 0.011;
    velocityRef.current = { vx: dy * 0.0025, vy: dx * 0.0025 };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 0.2;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      rotationRef.current.ry += step;
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      rotationRef.current.ry -= step;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      rotationRef.current.rx -= step;
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      rotationRef.current.rx += step;
    } else if (event.key === ' ') {
      event.preventDefault();
      setPaused((prev) => !prev);
    }
  };

  const handleReset = () => {
    rotationRef.current = { rx: 0.48, ry: 0.65 };
    velocityRef.current = { vx: 0, vy: 0 };
  };

  const meta = VARIANT_META[variant];

  return (
    <div
      className={`flex flex-col border-[var(--color-grid-line)] bg-[var(--color-bg-deep)] ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-grid-line)] px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="font-mono-meta text-[var(--color-accent)]">
            {meta.code} / {meta.label}
          </p>
          <p className="mt-0.5 font-mono-meta text-[var(--color-text-muted)]">
            {reducedMotion && paused ? 'Reduced motion active (manual drag)' : meta.hint}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            aria-pressed={paused}
            aria-label={paused ? `Play ${meta.label} 3D rotation` : `Pause ${meta.label} 3D rotation`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-[var(--color-grid-strong)] px-3 font-mono-meta text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            {paused ? 'Play' : 'Pause'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label={`Reset ${meta.label} 3D view`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-[var(--color-grid-line)] px-3 font-mono-meta text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text-primary)]"
          >
            Reset
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        role="application"
        tabIndex={0}
        aria-label={`Interactive 3D ${meta.label}. Drag with pointer or press arrow keys to rotate, spacebar to pause.`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={`relative w-full select-none touch-none cursor-grab active:cursor-grabbing ${
          compact ? 'h-[220px] sm:h-[250px]' : 'h-[260px] sm:h-[300px]'
        }`}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block h-full w-full"
        />
      </div>
    </div>
  );
}
