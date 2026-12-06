import type { Project } from "../lib/data";

/**
 * Monochrome architectural cover art — pure black & white wireframes
 * with a subtle dot-matrix backdrop and CSS-only hover micro-animations.
 */
export default function ProjectCover({
  variant,
  className = "",
}: {
  variant: Project["cover"];
  accent?: string;
  className?: string;
}) {
  const id = `cv-${variant}`;
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--bg)] ${className}`}
    >
      <svg
        viewBox="0 0 400 240"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        role="img"
        aria-label={`${variant} cover art`}
      >
        <defs>
          <pattern
            id={`${id}-dots`}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.5" cy="1.5" r="0.9" fill="var(--cover-ink)" opacity="0.14" />
          </pattern>
          <linearGradient id={`${id}-panel`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--cover-ink)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--cover-ink)" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <rect width="400" height="240" fill={`url(#${id}-dots)`} />

        {variant === "messaging" && <Messaging id={id} />}
        {variant === "dashboard" && <Dashboard id={id} />}
        {variant === "ai" && <Ai id={id} />}
        {variant === "chat" && <Chat id={id} />}
        {variant === "jobs" && <Jobs id={id} />}
        {variant === "auth" && <Auth id={id} />}
      </svg>
    </div>
  );
}

const panel = (id: string) => ({
  fill: `url(#${id}-panel)`,
  stroke: "var(--cover-edge)",
  strokeWidth: 1,
});

const ink = (o: number) => ({ fill: "var(--cover-ink)", opacity: o });

/** Xobito — WhatsApp/CRM broadcast fan-out */
function Messaging({ id }: { id: string }) {
  return (
    <g>
      <rect x="40" y="46" width="150" height="52" rx="14" {...panel(id)} />
      <rect x="58" y="64" width="96" height="7" rx="3.5" {...ink(0.85)} />
      <rect x="58" y="79" width="62" height="6" rx="3" {...ink(0.32)} />

      {[70, 132, 194].map((y, i) => (
        <path
          key={i}
          className="cover-flow"
          d={`M196 72 C 236 72, 236 ${y}, 268 ${y}`}
          fill="none"
          stroke="var(--cover-ink)"
          strokeWidth="1.5"
          strokeOpacity="0.45"
          strokeDasharray="4 4"
        />
      ))}

      {[70, 132, 194].map((y, i) => (
        <g key={i}>
          <rect x="268" y={y - 17} width="96" height="34" rx="17" {...panel(id)} />
          <circle
            cx="288"
            cy={y}
            r="7"
            className="cover-dot"
            style={{ animationDelay: `${i * 0.18}s` }}
            {...ink(i === 0 ? 0.95 : 0.55)}
          />
          <rect x="303" y={y - 3.5} width="46" height="7" rx="3.5" {...ink(0.5)} />
        </g>
      ))}
      <circle cx="196" cy="72" r="4.5" {...ink(0.95)} />
    </g>
  );
}

/** Clapvo — data grid / dashboard */
function Dashboard({ id }: { id: string }) {
  const bars = [38, 62, 30, 78, 52, 88, 46];
  return (
    <g>
      <rect x="28" y="30" width="344" height="180" rx="14" {...panel(id)} />
      <rect x="44" y="46" width="90" height="8" rx="4" {...ink(0.75)} />
      <rect x="44" y="62" width="52" height="6" rx="3" {...ink(0.28)} />
      {bars.map((h, i) => (
        <rect
          key={i}
          className="cover-bar"
          style={{ animationDelay: `${i * 0.12}s` }}
          x={48 + i * 44}
          y={190 - h}
          width="26"
          height={h}
          rx="5"
          fill="var(--cover-ink)"
          opacity={i === 5 ? 0.9 : 0.25 + (i % 3) * 0.14}
        />
      ))}
      <polyline
        points={bars.map((h, i) => `${61 + i * 44},${186 - h - 14}`).join(" ")}
        fill="none"
        stroke="var(--cover-ink)"
        strokeOpacity="0.85"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {bars.map((h, i) => (
        <circle key={i} cx={61 + i * 44} cy={186 - h - 14} r="3" {...ink(0.95)} />
      ))}
    </g>
  );
}

/** AI Interview Agent — neural node graph + waveform */
function Ai({ id }: { id: string }) {
  const nodes = [
    [96, 70], [96, 170], [180, 120], [180, 48], [180, 192], [262, 120],
  ];
  const edges = [[0, 2], [1, 2], [0, 3], [1, 4], [2, 5], [3, 5], [4, 5]];
  return (
    <g>
      <rect x="52" y="24" width="296" height="192" rx="14" {...panel(id)} />
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="var(--cover-ink)"
          strokeWidth="1.4"
          strokeOpacity="0.38"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle
          key={i}
          className={i === 5 ? "cover-dot" : undefined}
          cx={x}
          cy={y}
          r={i === 5 ? 12 : 7}
          fill="var(--cover-ink)"
          opacity={i === 5 ? 0.95 : 0.65}
        />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={i}
          className="cover-wave"
          style={{ animationDelay: `${i * 0.1}s` }}
          x={290 + i * 8}
          y={120 - [10, 22, 14, 30, 18, 26, 12, 20][i] / 2}
          width="4"
          height={[10, 22, 14, 30, 18, 26, 12, 20][i]}
          rx="2"
          {...ink(0.75)}
        />
      ))}
    </g>
  );
}

/** Chat app — threaded conversation */
function Chat({ id }: { id: string }) {
  return (
    <g>
      <rect x="46" y="24" width="308" height="192" rx="14" {...panel(id)} />
      <rect x="66" y="48" width="140" height="40" rx="12" {...panel(id)} />
      <rect x="82" y="63" width="86" height="6" rx="3" {...ink(0.55)} />
      <rect x="82" y="74" width="52" height="5" rx="2.5" {...ink(0.25)} />

      <rect x="194" y="100" width="140" height="40" rx="12" fill="var(--cover-ink)" opacity="0.92" />
      <rect x="210" y="115" width="90" height="6" rx="3" fill="var(--bg)" opacity="0.85" />
      <rect x="210" y="126" width="56" height="5" rx="2.5" fill="var(--bg)" opacity="0.5" />

      <rect x="66" y="152" width="72" height="34" rx="17" {...panel(id)} />
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          className="cover-dot"
          style={{ animationDelay: `${i * 0.22}s` }}
          cx={86 + i * 16}
          cy="169"
          r="4"
          {...ink(0.65)}
        />
      ))}
      <circle cx="330" cy="52" r="5" className="cover-dot" {...ink(0.9)} />
    </g>
  );
}

/** Job search — result list + search bar */
function Jobs({ id }: { id: string }) {
  return (
    <g>
      <rect x="44" y="30" width="312" height="40" rx="20" {...panel(id)} />
      <circle cx="70" cy="50" r="8.5" fill="none" stroke="var(--cover-ink)" strokeWidth="2" opacity="0.85" />
      <line x1="76" y1="56" x2="83" y2="63" stroke="var(--cover-ink)" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      <rect x="96" y="46.5" width="120" height="7" rx="3.5" {...ink(0.45)} />

      {[86, 138, 190].map((y, i) => (
        <g key={i}>
          <rect x="44" y={y} width="312" height="42" rx="12" {...panel(id)} />
          <rect x="60" y={y + 11} width="20" height="20" rx="6" {...ink(i === 0 ? 0.9 : 0.45)} />
          <rect x="92" y={y + 13} width={[120, 96, 138][i]} height="7" rx="3.5" {...ink(0.6)} />
          <rect x="92" y={y + 26} width={[70, 54, 84][i]} height="5" rx="2.5" {...ink(0.25)} />
          <rect x="300" y={y + 14} width="40" height="14" rx="7" {...ink(0.22)} />
        </g>
      ))}
    </g>
  );
}

/** Auth system — shield + token exchange */
function Auth({ id }: { id: string }) {
  return (
    <g>
      <path
        d="M200 40 L262 66 V126 C262 166 232 190 200 202 C168 190 138 166 138 126 V66 Z"
        fill={`url(#${id}-panel)`}
        stroke="var(--cover-ink)"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      <circle cx="200" cy="112" r="14" className="cover-dot" {...ink(0.9)} />
      <path d="M195 122 h10 l3 24 h-16 Z" {...ink(0.9)} />

      <rect x="42" y="70" width="76" height="30" rx="15" {...panel(id)} />
      <rect x="58" y="82" width="44" height="6" rx="3" {...ink(0.55)} />
      <rect x="282" y="146" width="76" height="30" rx="15" {...panel(id)} />
      <rect x="298" y="158" width="44" height="6" rx="3" {...ink(0.55)} />

      <path
        className="cover-flow"
        d="M120 85 C 142 85, 130 108, 150 112"
        fill="none"
        stroke="var(--cover-ink)"
        strokeWidth="1.5"
        strokeOpacity="0.5"
        strokeDasharray="4 4"
      />
      <path
        className="cover-flow"
        d="M250 128 C 272 132, 262 158, 280 160"
        fill="none"
        stroke="var(--cover-ink)"
        strokeWidth="1.5"
        strokeOpacity="0.5"
        strokeDasharray="4 4"
      />
    </g>
  );
}
