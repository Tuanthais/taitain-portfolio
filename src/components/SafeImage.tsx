import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-surface-muted text-ink-muted p-6 text-center select-none ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-xl bg-surface border border-border-subtle flex items-center justify-center mb-2.5 text-primary-ink">
          <ImageIcon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted max-w-[220px] leading-relaxed">
          {fallbackLabel || 'Image Unavailable'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
