import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MOTION_EASE } from './motion/MotionPrimitives';
import { TechnologyLogo } from './assets/TechnologyLogo';

interface SkillChipProps {
  name: string;
  context: string;
  logoSrc?: string;
  mono?: boolean;
  accentClass?: string;
}

export function SkillChip({
  name,
  context,
  logoSrc,
  mono = false,
  accentClass,
}: SkillChipProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs sm:text-sm transition-all duration-150 cursor-pointer hover:-translate-y-0.5 ${
          mono ? 'font-mono text-xs' : 'font-medium'
        } ${
          accentClass
            ? accentClass
            : 'border-border-subtle bg-surface-muted text-ink hover:border-primary/50 hover:text-primary-ink'
        }`}
        aria-label={`${name}: ${context}`}
      >
        <TechnologyLogo name={name} src={logoSrc} size="xs" bare />
        <span>{name}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16, ease: MOTION_EASE }}
            className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30 w-max max-w-[240px] rounded-lg border border-border-strong bg-surface-elevated px-3 py-2 text-xs leading-snug text-ink shadow-xl"
          >
            <span className="font-semibold block text-ink">{name}</span>
            <span className="text-ink-muted block mt-0.5">{context}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
