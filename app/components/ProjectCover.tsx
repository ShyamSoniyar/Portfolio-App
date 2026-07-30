import type { Project } from "../lib/data";

/**
 * Procedurally generated cover art — no image assets required.
 * Each variant is an abstract glass "UI shard" tinted by the project accent.
 * Ink colors come from --cover-ink / --cover-edge so both themes stay legible.
 */
export default function ProjectCover({
  variant,
  accent,
  className = "",
}: {
  variant: Project["cover"];
  accent: string;
  className?: string;
}) {
  const id = `cv-${variant}`;
  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${className}`}
      style={{ background: `linear-gradient(145deg, ${accent}22, transparent 60%)` }}
    >
      <svg
        viewBox="0 0 400 240"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        role="img"
        aria-label={`${variant} cover art`}
      >
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--cover-ink)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--cover-ink)" stopOpacity="0.04" />
          </linearGradient>
          <filter id={`${id}-blur`}>
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        {/* Ambient light bloom */}
        <circle cx="90" cy="60" r="70" fill={accent} opacity="0.5" filter={`url(#${id}-blur)`} />
        <circle cx="320" cy="200" r="80" fill={accent} opacity="0.3" filter={`url(#${id}-blur)`} />

        {variant === "messaging" && <Messaging id={id} accent={accent} />}
        {variant === "dashboard" && <Dashboard id={id} />}
        {variant === "ai" && <Ai id={id} accent={accent} />}
        {variant === "chat" && <Chat id={id} accent={accent} />}
        {variant === "jobs" && <Jobs id={id} accent={accent} />}
        {variant === "auth" && <Auth id={id} accent={accent} />}
      </svg>
    </div>
  );
}

const panel = (id: string) => ({
  fill: `url(#${id}-glass)`,
  stroke: "var(--cover-edge)",
  strokeWidth: 1,
});

const ink = (o: number) => ({ fill: "var(--cover-ink)", opacity: o });

/** Xobito — WhatsApp/CRM broadcast fan-out */
function Messaging({ id, accent }: { id: string; accent: string }) {
  return (
    <g>
      {/* Outbound bubble */}
      <rect x="40" y="46" width="150" height="52" rx="18" {...panel(id)} />
      <rect x="58" y="64" width="96" height="7" rx="3.5" {...ink(0.5)} />
      <rect x="58" y="79" width="62" height="6" rx="3" {...ink(0.25)} />

      {/* Fan-out connectors */}
      {[70, 132, 194].map((y, i) => (
        <path
          key={i}
          d={`M196 72 C 236 72, 236 ${y}, 268 ${y}`}
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeOpacity="0.55"
        />
      ))}

      {/* Recipient chips */}
      {[70, 132, 194].map((y, i) => (
        <g key={i}>
          <rect x="268" y={y - 17} width="96" height="34" rx="17" {...panel(id)} />
          <circle cx="288" cy={y} r="8" fill={accent} opacity="0.85" />
          <rect x="303" y={y - 4} width="46" height="7" rx="3.5" {...ink(0.4)} />
        </g>
      ))}
      <circle cx="196" cy="72" r="5" fill={accent} />
    </g>
  );
}

/** Clapvo — data grid / dashboard */
function Dashboard({ id }: { id: string }) {
  const bars = [38, 62, 30, 78, 52, 88, 46];
  return (
    <g>
      <rect x="28" y="30" width="344" height="180" rx="16" {...panel(id)} />
      <rect x="44" y="46" width="90" height="8" rx="4" {...ink(0.5)} />
      <rect x="44" y="62" width="52" height="6" rx="3" {...ink(0.22)} />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={48 + i * 44}
          y={190 - h}
          width="26"
          height={h}
          rx="7"
          fill={`url(#${id}-g)`}
        />
      ))}
      <polyline
        points={bars.map((h, i) => `${61 + i * 44},${186 - h - 14}`).join(" ")}
        fill="none"
        stroke="var(--cover-ink)"
        strokeOpacity="0.75"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {bars.map((h, i) => (
        <circle key={i} cx={61 + i * 44} cy={186 - h - 14} r="3" fill="var(--cover-ink)" />
      ))}
    </g>
  );
}

/** AI Interview Agent — neural node graph + transcript */
function Ai({ id, accent }: { id: string; accent: string }) {
  const nodes = [
    [96, 70], [96, 170], [180, 120], [180, 48], [180, 192], [262, 120],
  ];
  const edges = [[0, 2], [1, 2], [0, 3], [1, 4], [2, 5], [3, 5], [4, 5]];
  return (
    <g>
      <rect x="52" y="24" width="296" height="192" rx="18" {...panel(id)} />
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={accent}
          strokeWidth="1.6"
          strokeOpacity="0.5"
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 5 ? 13 : 8} fill={accent} opacity={0.9} />
      ))}
      {/* Waveform = spoken answer */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={i}
          x={290 + i * 8}
          y={120 - [10, 22, 14, 30, 18, 26, 12, 20][i] / 2}
          width="4"
          height={[10, 22, 14, 30, 18, 26, 12, 20][i]}
          rx="2"
          {...ink(0.55)}
        />
      ))}
    </g>
  );
}

/** Chat app — threaded conversation */
function Chat({ id, accent }: { id: string; accent: string }) {
  return (
    <g>
      <rect x="46" y="24" width="308" height="192" rx="18" {...panel(id)} />
      {/* Incoming */}
      <rect x="66" y="48" width="140" height="40" rx="14" {...panel(id)} />
      <rect x="82" y="63" width="86" height="6" rx="3" {...ink(0.4)} />
      <rect x="82" y="74" width="52" height="5" rx="2.5" {...ink(0.2)} />
      {/* Outgoing (accent) */}
      <rect x="194" y="100" width="140" height="40" rx="14" fill={accent} opacity="0.85" />
      <rect x="210" y="115" width="90" height="6" rx="3" fill="#fff" opacity="0.75" />
      <rect x="210" y="126" width="56" height="5" rx="2.5" fill="#fff" opacity="0.45" />
      {/* Typing indicator */}
      <rect x="66" y="152" width="72" height="34" rx="17" {...panel(id)} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={86 + i * 16} cy="169" r="4.5" {...ink(0.5)} />
      ))}
      {/* Presence dot */}
      <circle cx="330" cy="52" r="6" fill={accent} />
    </g>
  );
}

/** Job search — result list + search bar */
function Jobs({ id, accent }: { id: string; accent: string }) {
  return (
    <g>
      {/* Search bar */}
      <rect x="44" y="30" width="312" height="40" rx="20" {...panel(id)} />
      <circle cx="70" cy="50" r="9" fill="none" stroke={accent} strokeWidth="2.5" />
      <line x1="77" y1="57" x2="84" y2="64" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
      <rect x="96" y="46" width="120" height="7" rx="3.5" {...ink(0.35)} />

      {/* Result rows */}
      {[86, 138, 190].map((y, i) => (
        <g key={i}>
          <rect x="44" y={y} width="312" height="42" rx="14" {...panel(id)} />
          <rect x="60" y={y + 11} width="20" height="20" rx="6" fill={accent} opacity={0.85} />
          <rect x="92" y={y + 13} width={[120, 96, 138][i]} height="7" rx="3.5" {...ink(0.42)} />
          <rect x="92" y={y + 26} width={[70, 54, 84][i]} height="5" rx="2.5" {...ink(0.2)} />
          <rect x="300" y={y + 14} width="40" height="14" rx="7" fill={accent} opacity="0.3" />
        </g>
      ))}
    </g>
  );
}

/** Auth system — shield + token exchange */
function Auth({ id, accent }: { id: string; accent: string }) {
  return (
    <g>
      {/* Shield */}
      <path
        d="M200 40 L262 66 V126 C262 166 232 190 200 202 C168 190 138 166 138 126 V66 Z"
        fill={`url(#${id}-g)`}
        stroke="var(--cover-edge)"
        strokeWidth="1.5"
      />
      {/* Keyhole */}
      <circle cx="200" cy="112" r="15" fill="var(--cover-ink)" opacity="0.85" />
      <path d="M195 122 h10 l3 26 h-16 Z" fill="var(--cover-ink)" opacity="0.85" />

      {/* Token chips flowing in/out */}
      <rect x="42" y="70" width="76" height="30" rx="15" {...panel(id)} />
      <rect x="58" y="82" width="44" height="6" rx="3" {...ink(0.4)} />
      <rect x="282" y="146" width="76" height="30" rx="15" {...panel(id)} />
      <rect x="298" y="158" width="44" height="6" rx="3" {...ink(0.4)} />

      <path d="M120 85 C 142 85, 130 108, 150 112" fill="none" stroke={accent} strokeWidth="2" strokeOpacity="0.6" strokeDasharray="5 5" />
      <path d="M250 128 C 272 132, 262 158, 280 160" fill="none" stroke={accent} strokeWidth="2" strokeOpacity="0.6" strokeDasharray="5 5" />
    </g>
  );
}
