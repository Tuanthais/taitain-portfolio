import { useState } from 'react';
import { Award, ExternalLink, FileText, GraduationCap, Maximize2 } from 'lucide-react';
import type { CertificationItem, EducationItem } from '../types/portfolio';
import { siteConfig } from '../data/profile';
import { isSafeExternalUrl, resolveAssetUrl } from '../lib/assetResolver';
import { CertificationBadge } from './assets';
import { DiagramModal } from './DiagramModal';

interface CertificationsSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
  compact?: boolean;
}

export function CertificationsSection({
  education,
  certifications,
  compact = true,
}: CertificationsSectionProps) {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const editorialMode = siteConfig.caseStudyEditorialMode;

  const degrees = education.filter((e) => e.type === 'degree');
  const international = education.filter((e) => e.type === 'international');
  const visibleCerts = certifications.filter((c) => c.visibility !== 'private');

  if (compact) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="surface-card rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-pillar-tech/12 text-pillar-tech flex items-center justify-center">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-title-lg font-bold text-ink">
              Education &amp; International Programs
            </h3>
          </div>
          <div className="space-y-3.5">
            {[...degrees, ...international].map((edu) => (
              <div
                key={edu.id}
                className="p-4 rounded-xl border border-border-subtle bg-surface-muted/60 hover:border-pillar-tech/40 transition-colors"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{edu.degree}</p>
                  <span className="font-mono text-[11px] text-pillar-tech font-medium tabular-nums">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-ink-muted mt-1">
                  {edu.institution} · {edu.statusOrGpa}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-pillar-delivery/12 text-pillar-delivery flex items-center justify-center">
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-title-lg font-bold text-ink">Certifications &amp; Achievements</h3>
          </div>
          <div className="space-y-3.5">
            {visibleCerts.map((cert) => (
              <div
                key={cert.id}
                className="p-4 rounded-xl border border-border-subtle bg-surface-muted/60 hover:border-pillar-delivery/40 transition-colors flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold text-ink leading-snug">{cert.title}</p>
                  <p className="text-xs text-ink-muted mt-1">{cert.issuer}</p>
                </div>
                <span className="font-mono text-[11px] text-ink-muted shrink-0 tabular-nums">
                  {cert.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleCerts.map((cert) => {
          const pdfHref = resolveAssetUrl(cert.pdfUrl);
          const credHref = isSafeExternalUrl(cert.credentialUrl)
            ? cert.credentialUrl!.trim()
            : undefined;
          const hasActions = Boolean(cert.imageSrc || pdfHref || credHref);
          return (
            <article
              key={cert.id}
              className="surface-card surface-card-interactive rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <CertificationBadge
                    title={cert.title}
                    assetId={cert.badgeAssetId || `badge-${cert.id}`}
                    src={cert.badgeSrc}
                  />
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {cert.date}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-ink leading-snug">{cert.title}</h3>
                <p className="text-xs font-medium text-pillar-delivery mt-1.5">{cert.issuer}</p>
                {cert.credentialId && (
                  <p className="font-mono text-[11px] text-ink-muted mt-2">
                    Credential ID: {cert.credentialId}
                  </p>
                )}
                {cert.note && (
                  <p className="text-xs text-ink-muted mt-2.5 leading-relaxed">{cert.note}</p>
                )}
              </div>

              {(hasActions || editorialMode) && (
                <div className="mt-5 pt-3 border-t border-border-subtle flex flex-wrap items-center gap-4 text-xs">
                  {cert.imageSrc && (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-1.5 font-semibold text-primary-ink hover:text-primary transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>
                  )}
                  {pdfHref && (
                    <a
                      href={pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-primary-ink hover:text-primary transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </a>
                  )}
                  {credHref && (
                    <a
                      href={credHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-primary-ink hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Credential</span>
                    </a>
                  )}
                  {!hasActions && editorialMode && (
                    <span className="font-mono text-[10px] text-ink-faint">
                      {cert.badgeLabel} · {cert.credentialNote}
                    </span>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <DiagramModal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title || ''}
        caption={
          selectedCert ? `${selectedCert.issuer} · ${selectedCert.date}` : undefined
        }
        imageSrc={selectedCert?.imageSrc}
        imageAlt={selectedCert?.title}
      />
    </>
  );
}
