import type { CapabilityPillar } from '../types/portfolio';
import { getPillarAccentById } from '../lib/accents';
import { Icon } from './Icon';

interface CapabilityCardProps {
  pillar: CapabilityPillar;
}

export function CapabilityCard({ pillar }: CapabilityCardProps) {
  const accent = getPillarAccentById(pillar.id);

  const bentoSpan =
    pillar.id === 'technology'
      ? 'lg:col-span-4'
      : pillar.id === 'business'
        ? 'lg:col-span-2'
        : pillar.id === 'product'
          ? 'lg:col-span-2'
          : pillar.id === 'delivery'
            ? 'lg:col-span-2'
            : 'lg:col-span-2';

  const isAi = pillar.id === 'ai';

  return (
    <article
      className={`${bentoSpan} group relative rounded-2xl overflow-hidden surface-card surface-card-interactive p-6 sm:p-7 flex flex-col justify-between ${
        isAi ? 'ring-1 ring-pillar-ai/35' : ''
      }`}
    >
      {/* Subtle pillar-colored radial ambient glow */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity duration-300"
        style={{ backgroundColor: accent.hexVar }}
        aria-hidden="true"
      />

      {/* Subtle geometric background pattern */}
      <svg
        className="pointer-events-none absolute bottom-0 right-0 w-36 h-36 opacity-[0.07] dark:opacity-[0.1]"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        {isAi ? (
          <>
            <circle cx="90" cy="90" r="38" stroke={accent.hexVar} strokeWidth="1.2" />
            <circle cx="90" cy="90" r="22" stroke={accent.hexVar} strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="52" cy="90" r="4" fill={accent.hexVar} />
            <circle cx="90" cy="52" r="4" fill={accent.hexVar} />
            <path d="M52 90 L90 90 L90 52" stroke={accent.hexVar} strokeWidth="1" />
          </>
        ) : pillar.id === 'technology' ? (
          <>
            <path d="M20 110 L50 80 L85 80 L110 55" stroke={accent.hexVar} strokeWidth="1.2" />
            <path d="M40 120 L70 90 L120 90" stroke={accent.hexVar} strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="50" cy="80" r="3" fill={accent.hexVar} />
            <circle cx="85" cy="80" r="3" fill={accent.hexVar} />
          </>
        ) : (
          <>
            <rect x="46" y="46" width="60" height="60" rx="10" stroke={accent.hexVar} strokeWidth="1.2" />
            <rect x="64" y="64" width="60" height="60" rx="10" stroke={accent.hexVar} strokeWidth="1" strokeDasharray="4 4" />
          </>
        )}
      </svg>

      {/* Top accent bar */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] opacity-80 group-hover:opacity-100 transition-opacity"
        style={{
          background: isAi
            ? 'linear-gradient(90deg, var(--pillar-tech), var(--pillar-ai))'
            : accent.hexVar,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3 mb-5">
          <span
            className="font-mono text-[11px] uppercase tracking-[0.12em] font-semibold"
            style={{ color: accent.hexVar }}
          >
            {pillar.label}
          </span>
          <div
            className="w-10 h-10 rounded-xl border border-border-subtle flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
            style={{
              backgroundColor: `color-mix(in srgb, ${accent.hexVar} 14%, transparent)`,
              color: accent.hexVar,
            }}
          >
            <Icon name={pillar.icon} className="w-5 h-5" />
          </div>
        </div>

        <h3 className="text-title-lg font-bold text-ink leading-snug">{pillar.title}</h3>

        {pillar.description && (
          <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
            {pillar.description}
          </p>
        )}

        <ul
          className={`mt-5 grid gap-x-5 gap-y-2.5 ${
            pillar.id === 'technology' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
          }`}
        >
          {pillar.skills.map((skill) => (
            <li
              key={skill}
              className="flex items-start gap-2.5 text-sm text-ink-secondary leading-snug"
            >
              <span
                className="mt-[7px] w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: accent.hexVar }}
                aria-hidden="true"
              />
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
