/**
 * Orchestration diagram: Marlim at the centre, eight integrations on a ring.
 * Geometry is generated from one radius and angle set so the nodes, spokes,
 * pulses and rings stay in step. Animation is CSS-only and respects reduced motion.
 */

const CX = 450;
const CY = 450;
const RING = 310;

const polar = (r: number, deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + r * Math.cos(rad), y: CY + r * Math.sin(rad) };
};

const NODES = [
  { label: 'Pagamentos', deg: -90, color: '#a3a2dc', below: false, icon: 'M3 6.5h18v11H3zM3 10.5h18M6.5 14.5h4' },
  { label: 'Checkout', deg: -45, color: '#5fb4f0', below: false, icon: 'M4.5 7.5h15l-1.2 11.1a1.5 1.5 0 0 1-1.5 1.4H7.2a1.5 1.5 0 0 1-1.5-1.4zM9 10V6.8a3 3 0 0 1 6 0V10' },
  { label: 'Autenticação', deg: 0, color: '#fb923c', below: false, icon: 'M5.5 10.5h13v10h-13zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5M12 14.6v2.4' },
  { label: 'Risco', deg: 45, color: '#ff1f87', below: true, icon: 'M12 3.8 2.6 20.2h18.8zM12 10.2v4.4M12 17.3v.3' },
  { label: 'Dados', deg: 90, color: '#cad5e2', below: true, icon: 'M20 6c0 1.7-3.6 3-8 3S4 7.7 4 6s3.6-3 8-3 8 1.3 8 3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3' },
  { label: 'Financeiro', deg: 135, color: '#00bb7f', below: true, icon: 'M2.5 7h19v10h-19zM14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M5.5 10.2v3.6M18.5 10.2v3.6' },
  { label: 'Marketplace', deg: 180, color: '#fcbb00', below: false, icon: 'M3.5 9.5h17V20h-17zM3.5 9.5 5.2 4.5h13.6l1.7 5M9.5 20v-5.5h5V20' },
  { label: 'Plataforma', deg: -135, color: '#2dd4bf', below: false, icon: 'M12 3.2 3 8l9 4.8L21 8zM3 12.4l9 4.8 9-4.8M3 16.8l9 4.8 9-4.8' },
];

const STEP_DELAY = 0.65; // seconds between sequential node glows and pulses

const ringDots = (r: number) =>
  [0, 45, 90, 135, 180, 225, 270, 315].map((deg) => polar(r, deg));

const spokeEnds = NODES.map((n) => polar(RING, n.deg));

/** Curved links between each node and the one two positions along the ring. */
const curves = NODES.map((_, i) => {
  const from = spokeEnds[i];
  const to = spokeEnds[(i + 2) % NODES.length];
  const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
  const ctrl = { x: CX + (mid.x - CX) * 0.65, y: CY + (mid.y - CY) * 0.65 };
  return { d: `M${from.x} ${from.y} Q${ctrl.x} ${ctrl.y} ${to.x} ${to.y}` };
});

const pulseDirections = NODES.map((_, i) => ({ deg: -90 + 45 * i, i }));

export function MarlimNetwork() {
  return (
    <svg
      className="network"
      viewBox="0 0 900 900"
      role="img"
      aria-label="Marlim no centro, conectada a pagamentos, checkout, autenticação, risco, dados, financeiro, marketplace e plataforma"
    >
      <defs>
        <radialGradient id="marlim-wg">
          <stop offset="0%" stopColor="#7472ca" stopOpacity=".5" />
          <stop offset="100%" stopColor="#7472ca" stopOpacity="0" />
        </radialGradient>
        <filter id="marlim-wb" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <circle cx={CX} cy={CY} r="410" fill="none" stroke="#7472ca" strokeOpacity=".45" strokeWidth="2" strokeDasharray="2 12" />
      <circle cx={CX} cy={CY} r="310" fill="none" stroke="#a3a2dc" strokeOpacity=".32" strokeWidth="2" />
      <circle cx={CX} cy={CY} r="230" fill="none" stroke="#a3a2dc" strokeOpacity=".2" strokeWidth="1.5" />
      <circle cx={CX} cy={CY} r="150" fill="none" stroke="#a3a2dc" strokeOpacity=".14" strokeWidth="1.5" />
      <circle className="halo" cx={CX} cy={CY} r="200" fill="url(#marlim-wg)" />

      {spokeEnds.map((p, i) => (
        <line key={`spoke-${i}`} x1={CX} y1={CY} x2={p.x} y2={p.y} stroke="#a3a2dc" strokeOpacity=".42" strokeWidth="2" />
      ))}
      {curves.map((c, i) => (
        <path key={`curve-${i}`} d={c.d} fill="none" stroke="#a3a2dc" strokeOpacity=".14" strokeWidth="1.5" />
      ))}

      {[150, 230].flatMap((r) =>
        ringDots(r).map((p, i) => (
          <circle key={`dot-${r}-${i}`} cx={p.x} cy={p.y} r="4" fill="#7472ca" opacity=".9" />
        )),
      )}

      <g className="orbit" style={{ animationDuration: '40s' }}>
        {[0, 180].map((deg) => {
          const p = polar(RING, deg);
          return <OrbitDot key={`oa-${deg}`} x={p.x} y={p.y} />;
        })}
      </g>
      <g className="orbit" style={{ animationDuration: '32s', animationDirection: 'reverse' }}>
        {[0, 180].map((deg) => {
          const p = polar(230, deg);
          return <OrbitDot key={`ob-${deg}`} x={p.x} y={p.y} />;
        })}
      </g>
      <g className="orbit" style={{ animationDuration: '22s' }}>
        <OrbitDot x={polar(150, 0).x} y={polar(150, 0).y} />
      </g>

      {pulseDirections.map(({ deg, i }) => {
        const d = polar(RING, deg);
        const dx = d.x - CX;
        const dy = d.y - CY;
        const isIn = i % 2 === 1;
        return (
          <g
            key={`pulse-${i}`}
            className={isIn ? 'pulse-in' : 'pulse-out'}
            style={{
              ['--dx' as string]: `${dx}px`,
              ['--dy' as string]: `${dy}px`,
              opacity: 0,
              animationDelay: `${-STEP_DELAY * i}s`,
            }}
          >
            <OrbitDot x={CX} y={CY} />
          </g>
        );
      })}

      {NODES.map((node, i) => {
        const p = spokeEnds[i];
        const labelY = node.below ? p.y + 78 : p.y - 56;
        return (
          <g key={node.label}>
            <circle
              className="nglow"
              cx={p.x}
              cy={p.y}
              r="44"
              fill={node.color}
              filter="url(#marlim-wb)"
              style={{ opacity: 0, animationDelay: `${-STEP_DELAY * i}s` }}
            />
            <circle cx={p.x} cy={p.y} r="36" fill="#161538" stroke={node.color} strokeWidth="3.5" />
            <path
              d={node.icon}
              transform={`translate(${p.x - 13.8} ${p.y - 13.8}) scale(1.15)`}
              fill="none"
              stroke={node.color}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x={p.x} y={labelY} textAnchor="middle" className="network__label">
              {node.label}
            </text>
          </g>
        );
      })}

      <circle className="cring" cx={CX} cy={CY} r="84" fill="none" stroke="#a3a2dc" strokeWidth="2" style={{ opacity: 0 }} />
      <circle cx={CX} cy={CY} r="84" fill="#1d1c4d" stroke="#a3a2dc" strokeWidth="5" />
      <text x={CX} y={CY + 14} textAnchor="middle" className="network__core-text">
        Marlim
      </text>
    </svg>
  );
}

function OrbitDot({ x, y }: { x: number; y: number }) {
  return (
    <>
      <circle cx={x} cy={y} r="13" fill="#c7c6ff" opacity=".5" filter="url(#marlim-wb)" />
      <circle cx={x} cy={y} r="6.5" fill="#e0e7ff" />
    </>
  );
}
