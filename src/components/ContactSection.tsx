import { ArrowUpRight, Download, Github, Globe, Linkedin, Mail, Phone, MessageCircle } from 'lucide-react';
import { profileData } from '../data/profile';
import { contactConfig, siteConfig } from '../data/siteConfig';
import { isSafeExternalUrl } from '../lib/assetResolver';
import { useCv } from './CvContext';

interface ContactSectionProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
}

export function ContactSection({
  eyebrow = 'Collaboration & Opportunities',
  headline = "Let's Build Practical Solutions Together.",
  description = 'Open to opportunities and collaboration across technology consulting, business analysis, product ownership, project delivery, and AI-enabled digital transformation.',
}: ContactSectionProps) {
  const { hasCv, downloadCv } = useCv();

  const email = (contactConfig.email || profileData.contactEmail || '').trim();
  const linkedInUrl = (contactConfig.linkedInUrl || profileData.contactLinkedInUrl || '').trim();
  const githubUrl = (contactConfig.githubUrl || '').trim();
  const websiteUrl = (contactConfig.websiteUrl || '').trim();
  const phone = (contactConfig.phone || '').trim();
  const zaloUrl = (contactConfig.zaloUrl || '').trim();
  const hasPhone = phone.length > 0;
  const hasZalo = isSafeExternalUrl(zaloUrl);

  const hasEmail = email.length > 0;
  const hasLinkedIn = isSafeExternalUrl(linkedInUrl);
  const hasGitHub = isSafeExternalUrl(githubUrl);
  const hasWebsite = isSafeExternalUrl(websiteUrl);
  const showCvAction = hasCv || siteConfig.caseStudyEditorialMode;

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-border-subtle bg-canvas-subtle transition-colors duration-300"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="relative overflow-hidden surface-card rounded-3xl p-6 sm:p-10 md:p-14">
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-25 bg-pillar-tech"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-20 bg-pillar-ai"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-mono-xs uppercase tracking-[0.12em] text-primary-ink font-semibold mb-3">
                {eyebrow}
              </p>
              <h2
                id="contact-heading"
                className="text-headline-lg-mobile md:text-headline-lg font-bold tracking-tight text-ink"
              >
                {headline}
              </h2>
              <p className="mt-4 text-body-md sm:text-body-lg text-ink-secondary leading-relaxed max-w-2xl">
                {description}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              {hasEmail && (
                <a
                  href={`mailto:${email}`}
                  className="min-h-[56px] px-4 py-3 rounded-xl border border-border-subtle bg-surface-muted/60 hover:bg-surface hover:border-pillar-tech/60 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-pillar-tech/12 text-pillar-tech flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Email
                      </p>
                      <p className="text-sm font-semibold text-ink truncate">
                        {contactConfig.emailDisplay || profileData.contactEmailDisplay || email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-pillar-tech group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              )}

              {hasPhone && (
                <a
                  href={`tel:${phone}`}
                  className="min-h-[56px] px-4 py-3 rounded-xl border border-border-subtle bg-surface-muted/60 hover:bg-surface hover:border-pillar-tech/60 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-pillar-tech/12 text-pillar-tech flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Phone
                      </p>
                      <p className="text-sm font-semibold text-ink truncate">
                        {contactConfig.phoneDisplay || phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0" />
                </a>
              )}
              
              {hasLinkedIn && (
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[56px] px-4 py-3 rounded-xl border border-border-subtle bg-surface-muted/60 hover:bg-surface hover:border-pillar-ai/60 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-pillar-ai/12 text-pillar-ai flex items-center justify-center shrink-0">
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        LinkedIn
                      </p>
                      <p className="text-sm font-semibold text-ink truncate">
                        {contactConfig.linkedInDisplay || profileData.contactLinkedInDisplay || linkedInUrl}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-pillar-ai group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              )}

              {hasGitHub && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[56px] px-4 py-3 rounded-xl border border-border-subtle bg-surface-muted/60 hover:bg-surface hover:border-pillar-product/60 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-pillar-product/12 text-pillar-product flex items-center justify-center shrink-0">
                      <Github className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        GitHub
                      </p>
                      <p className="text-sm font-semibold text-ink truncate">
                        {contactConfig.githubDisplay || githubUrl}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-pillar-product transition-all shrink-0" />
                </a>
              )}

              {hasWebsite && (
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[56px] px-4 py-3 rounded-xl border border-border-subtle bg-surface-muted/60 hover:bg-surface hover:border-pillar-ba/60 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-pillar-ba/12 text-pillar-ba flex items-center justify-center shrink-0">
                      <Globe className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        Website
                      </p>
                      <p className="text-sm font-semibold text-ink truncate">
                        {contactConfig.websiteDisplay || websiteUrl}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-pillar-ba transition-all shrink-0" />
                </a>
              )}

              {showCvAction && (
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={downloadCv}
                    className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover transition-all duration-200 hover:-translate-y-0.5 shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </button>
                  {contactConfig.cvLastUpdated && (
                    <p className="text-center font-mono text-[10px] text-ink-muted">
                      Updated {contactConfig.cvLastUpdated}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
