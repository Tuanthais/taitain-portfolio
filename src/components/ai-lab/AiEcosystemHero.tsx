import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Play, Sparkles } from 'lucide-react';
import type { AiToolItem } from '../../types/portfolio';
import { AiToolBadge } from './AiToolBadge';
import { MOTION_EASE, Reveal } from '../motion/MotionPrimitives';

interface AiEcosystemHeroProps {
  tools: AiToolItem[];
  onExploreSolutions: () => void;
  onTryDemos: () => void;
}

/** Coordinates inside the 640x400 SVG canvas for the 6 radial tool nodes */
const NODE_LAYOUT = [
  { id: 'chatgpt', x: 112, y: 78 },
  { id: 'notebooklm', x: 320, y: 42 },
  { id: 'stitch', x: 528, y: 78 },
  { id: 'google-ai-studio', x: 540, y: 296 },
  { id: 'base44', x: 320, y: 350 },
  { id: 'n8n', x: 100, y: 296 },
];

const CENTER = { x: 320, y: 196 };

export function AiEcosystemHero({
  tools,
  onExploreSolutions,
  onTryDemos,
}: AiEcosystemHeroProps) {
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('google-ai-studio');
  const activeTool = tools.find((t) => t.id === selectedId) ?? tools[0];

  const nodes = tools.map((tool, index) => {
    const pos = NODE_LAYOUT.find((n) => n.id === tool.id) ?? NODE_LAYOUT[index % NODE_LAYOUT.length];
    return { tool, ...pos };
  });

  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-canvas py-14 sm:py-20">
      {/* Ambient blue, cyan, and violet mesh orbs */}
      <div
        className="hero-orb-a pointer-events-none absolute -top-28 right-[4%] w-[460px] h-[460px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.26) 0%, rgba(59,130,246,0.16) 52%, transparent 74%)',
        }}
        aria-hidden="true"
      />
      <div
        className="hero-orb-b pointer-events-none absolute -bottom-24 left-[2%] w-[380px] h-[380px] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.22) 0%, rgba(59,130,246,0.10) 55%, transparent 76%)',
        }}
        aria-hidden="true"
      />
      {/* Subtle architectural dot-grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 dot-grid-bg opacity-65"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-mono-xs uppercase tracking-[0.14em] text-pillar-ai font-semibold mb-4 inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>TAITAIN. / AI INNOVATION LAB</span>
            </p>
            <h1 className="text-display-lg-mobile sm:text-5xl xl:text-[3.35rem] font-extrabold tracking-tight text-ink leading-[1.06]">
              Beyond Using AI.{' '}
              <span className="text-accent-gradient">Building With AI.</span>
            </h1>
            <p className="mt-5 text-body-md sm:text-body-lg text-ink-secondary leading-relaxed max-w-xl">
              Connecting artificial intelligence, business analysis, product thinking, and intelligent automation to build practical digital solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onTryDemos}
                className="min-h-[46px] px-5 rounded-xl bg-primary hover:bg-primary-hover text-on-primary text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Try Interactive Demos</span>
              </button>
              <button
                type="button"
                onClick={onExploreSolutions}
                className="min-h-[46px] px-5 rounded-xl border border-border-strong bg-surface hover:bg-surface-hover text-ink text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>Explore AI Solutions</span>
                <ArrowDownRight className="w-4 h-4 text-pillar-ai" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 text-xs text-ink-muted leading-relaxed max-w-lg border-l-2 border-pillar-ai/50 pl-3">
              Representative tool ecosystem — visualizes how specialized platforms support analysis, design, development, and automation workflows. It does not imply live API integrations across every tool.
            </p>
          </Reveal>

          {/* Right Animated AI Ecosystem Orchestration Visualization */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="surface-card rounded-3xl overflow-hidden bg-surface/90 backdrop-blur-sm">
              <div className="px-5 py-3 border-b border-border-subtle bg-surface-muted/60 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-pillar-ai font-semibold">
                  AI Tool Ecosystem Map
                </span>
                <span className="font-mono text-[10px] text-ink-muted">
                  Click any node to inspect
                </span>
              </div>

              {/* Desktop / Tablet SVG Radial Hub */}
              <div className="hidden sm:block relative px-3 pt-4 pb-2">
                <svg
                  viewBox="0 0 640 400"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="TAITAIN central orchestration node connected to ChatGPT, Google NotebookLM, Google Stitch, Google AI Studio, Base44, and n8n"
                >
                  <defs>
                    <radialGradient id="aiCenterHalo" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="var(--pillar-ai)" stopOpacity="0.22" />
                      <stop offset="55%" stopColor="var(--pillar-product)" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Concentric guide rings */}
                  <circle cx={CENTER.x} cy={CENTER.y} r="158" fill="url(#aiCenterHalo)" />
                  <circle
                    cx={CENTER.x}
                    cy={CENTER.y}
                    r="116"
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx={CENTER.x}
                    cy={CENTER.y}
                    r="168"
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth="1"
                    opacity="0.55"
                  />

                  {/* Animated connecting lines + data-flow pulses */}
                  {nodes.map(({ tool, x, y }, idx) => {
                    const active = tool.id === selectedId;
                    const strokeColor = tool.accentVar || 'var(--pillar-ai)';
                    const pathD = `M ${CENTER.x} ${CENTER.y} Q ${(CENTER.x + x) / 2} ${y < CENTER.y ? (CENTER.y + y) / 2 - 18 : (CENTER.y + y) / 2 + 18} ${x} ${y}`;
                    return (
                      <g key={`link-${tool.id}`}>
                        <path
                          d={pathD}
                          fill="none"
                          stroke={active ? strokeColor : 'var(--border-strong)'}
                          strokeWidth={active ? 2.2 : 1.3}
                          opacity={active ? 0.95 : 0.45}
                          className={active && !reduceMotion ? 'flow-line-animated' : ''}
                        />
                        {!reduceMotion && (
                          <circle r={active ? 4 : 2.8} fill={strokeColor} opacity={active ? 1 : 0.7}>
                            <animateMotion
                              dur={`${3.4 + (idx % 3) * 0.7}s`}
                              repeatCount="indefinite"
                              path={pathD}
                            />
                          </circle>
                        )}
                      </g>
                    );
                  })}

                  {/* Central TAITAIN. Node */}
                  <g transform={`translate(${CENTER.x}, ${CENTER.y})`}>
                    <circle
                      r="54"
                      fill="var(--surface-elevated)"
                      stroke="var(--pillar-ai)"
                      strokeWidth="2"
                    />
                    <circle
                      r="46"
                      fill="none"
                      stroke="var(--border-subtle)"
                      strokeWidth="1"
                    />
                    <text
                      y="-4"
                      textAnchor="middle"
                      fill="var(--ink)"
                      className="font-extrabold text-[15px]"
                      style={{ letterSpacing: '-0.02em' }}
                    >
                      TAITAIN.
                    </text>
                    <text
                      y="15"
                      textAnchor="middle"
                      fill="var(--pillar-ai)"
                      className="font-mono text-[8.5px] font-semibold"
                      style={{ letterSpacing: '0.1em' }}
                    >
                      ORCHESTRATION
                    </text>
                  </g>

                  {/* Outer Tool Nodes */}
                  {nodes.map(({ tool, x, y }) => {
                    const active = tool.id === selectedId;
                    const accent = tool.accentVar || 'var(--pillar-ai)';
                    const pillW = 148;
                    const pillH = 48;
                    return (
                      <g
                        key={tool.id}
                        transform={`translate(${x - pillW / 2}, ${y - pillH / 2})`}
                        onClick={() => setSelectedId(tool.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedId(tool.id);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${tool.name} — ${tool.role}`}
                        aria-pressed={active}
                        className="cursor-pointer focus:outline-none"
                      >
                        <rect
                          width={pillW}
                          height={pillH}
                          rx="12"
                          fill="var(--surface-elevated)"
                          stroke={active ? accent : 'var(--border-strong)'}
                          strokeWidth={active ? 2 : 1}
                        />
                        {tool.logoSrc ? (
                          <image
                            href={tool.logoSrc}
                            x="10"
                            y="10"
                            width="28"
                            height="28"
                            preserveAspectRatio="xMidYMid meet"
                          />
                        ) : (
                          <>
                            <rect
                              x="10"
                              y="10"
                              width="28"
                              height="28"
                              rx="7"
                              fill={accent}
                              fillOpacity="0.14"
                            />
                            <text
                              x="24"
                              y="28"
                              textAnchor="middle"
                              fill={accent}
                              className="font-mono text-[9.5px] font-bold"
                            >
                              {(tool.shortLabel || tool.name.slice(0, 3)).slice(0, 3)}
                            </text>
                          </>
                        )}
                        <text
                          x="46"
                          y="22"
                          fill="var(--ink)"
                          className="text-[11px] font-bold"
                        >
                          {tool.name.replace(/^Google\s+/i, '')}
                        </text>
                        <text
                          x="46"
                          y="36"
                          fill="var(--ink-muted)"
                          className="font-mono text-[8.5px]"
                        >
                          {tool.role.slice(0, 20)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Mobile Compact Interactive Grid Fallback */}
              <div className="sm:hidden p-4 space-y-3">
                <div className="rounded-xl border border-pillar-ai/40 bg-pillar-ai/10 px-4 py-3 text-center">
                  <p className="text-sm font-extrabold tracking-tight text-ink">TAITAIN.</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-pillar-ai font-semibold">
                    Central Orchestration Hub
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {tools.map((tool) => {
                    const active = tool.id === selectedId;
                    const accent = tool.accentVar || 'var(--pillar-ai)';
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => setSelectedId(tool.id)}
                        aria-pressed={active}
                        className="rounded-xl border p-2.5 text-left flex items-center gap-2.5 cursor-pointer transition-colors bg-surface-elevated"
                        style={{
                          borderColor: active ? accent : 'var(--border-subtle)',
                        }}
                      >
                        <AiToolBadge
                          name={tool.name}
                          shortLabel={tool.shortLabel}
                          logoSrc={tool.logoSrc}
                          accentVar={accent}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-ink truncate">
                            {tool.name.replace(/^Google\s+/i, '')}
                          </p>
                          <p className="font-mono text-[9px] text-ink-muted truncate">
                            {tool.role}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Tool Preview Bar */}
              {activeTool && (
                <div className="border-t border-border-subtle bg-surface-elevated px-5 py-3.5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTool.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: MOTION_EASE }}
                      className="flex items-start gap-3"
                    >
                      <AiToolBadge
                        name={activeTool.name}
                        shortLabel={activeTool.shortLabel}
                        logoSrc={activeTool.logoSrc}
                        accentVar={activeTool.accentVar}
                        size="sm"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-sm font-bold text-ink">{activeTool.name}</span>
                          <span className="text-ink-faint" aria-hidden="true">·</span>
                          <span
                            className="font-mono text-[10px] uppercase tracking-wider font-semibold"
                            style={{ color: activeTool.accentVar || 'var(--pillar-ai)' }}
                          >
                            {activeTool.role}
                          </span>
                        </div>
                        <p className="text-xs text-ink-secondary leading-relaxed mt-0.5">
                          {activeTool.description}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
