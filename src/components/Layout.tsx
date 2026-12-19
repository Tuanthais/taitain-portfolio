import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './assets';
import { useCv } from './CvContext';
import { useTheme } from './ThemeContext';
import { BackToTopButton, MOTION_EASE, PageTransition } from './motion/MotionPrimitives';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'AI & Automation', to: '/ai-automation' },
  { label: 'Experience', to: '/experience' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { hasCv, downloadCv, scrollToContact } = useCv();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const showCvAction = hasCv || siteConfig.caseStudyEditorialMode;

  // Scroll to top, close mobile drawer, and sync route-specific document title
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setMobileMenuOpen(false);
    const routeTitle =
      siteConfig.pageTitles[pathname] ||
      (pathname.startsWith('/projects/')
        ? `Case Study — ${siteConfig.brandWordmark}. | ${siteConfig.authorName}`
        : siteConfig.defaultTitle);
    document.title = routeTitle;
  }, [pathname]);

  // Close drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  const handleContactClick = () => {
    setMobileMenuOpen(false);
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-canvas text-ink selection:bg-primary/25 selection:text-ink transition-colors duration-300">
        {/* Persistent Glass Sticky Navigation */}
        <header
          className="sticky top-0 z-50 h-16 border-b border-border-subtle backdrop-blur-md transition-colors duration-300"
          style={{ backgroundColor: 'var(--header-bg)' }}
        >
          <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-8">
            {/* Left: Single Wordmark */}
            <Link
              to="/"
              className="whitespace-nowrap shrink-0 flex items-center"
              aria-label="TAITAIN Home"
            >
              <BrandLogo className="h-7 w-auto" />
            </Link>

            {/* Center: Desktop Nav Links with Animated Active Underline */}
            <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
              {navItems.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1.5 ${
                      active
                        ? 'text-primary-ink font-semibold'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="header-active-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-gradient-to-r from-pillar-tech via-pillar-product to-pillar-ai"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={handleContactClick}
                className="text-sm font-medium whitespace-nowrap shrink-0 text-ink-muted hover:text-ink transition-colors py-1.5 cursor-pointer"
              >
                Contact
              </button>
            </nav>

            {/* Right: Theme Switch + Download CV + Mobile Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border-subtle bg-surface hover:border-primary/50 text-ink transition-all duration-200 cursor-pointer"
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.16, ease: MOTION_EASE }}
                    className="inline-flex"
                  >
                    {theme === 'dark' ? (
                      <Sun className="w-4 h-4 text-pillar-delivery" aria-hidden="true" />
                    ) : (
                      <Moon className="w-4 h-4 text-primary" aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              {showCvAction && (
                <button
                  type="button"
                  onClick={downloadCv}
                  className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover transition-all duration-200 hover:-translate-y-px shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-border-subtle bg-surface text-ink hover:bg-surface-muted transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="lg:hidden fixed inset-x-0 top-16 z-40 border-b border-border-subtle bg-surface/95 backdrop-blur-lg shadow-2xl"
            >
              <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile Navigation">
                {navItems.map((item) => {
                  const active = isActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`min-h-[44px] px-3.5 rounded-lg flex items-center text-sm font-medium transition-colors ${
                        active
                          ? 'bg-primary-soft text-primary-ink font-semibold border border-primary/30'
                          : 'text-ink-secondary hover:bg-surface-muted hover:text-ink'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="min-h-[44px] px-3.5 rounded-lg flex items-center text-left text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors cursor-pointer"
                >
                  Contact
                </button>
                {showCvAction && (
                  <div className="pt-3 mt-2 border-t border-border-subtle">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        downloadCv();
                      }}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download CV</span>
                    </button>
                  </div>
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content with Route Entrance */}
        <main className="flex-1">
          <PageTransition key={pathname}>{children}</PageTransition>
        </main>

        {/* Shared Footer */}
        <footer className="border-t border-border-subtle bg-canvas-subtle transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <Link
                  to="/"
                  className="inline-flex items-center"
                  aria-label="TAITAIN Home"
                >
                  <BrandLogo className="h-7 w-auto" />
                </Link>
                <p className="text-sm text-ink-muted mt-1.5">
                  {profileData.footerTagline}
                </p>
              </div>

              <nav
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted"
                aria-label="Footer Navigation"
              >
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="hover:text-primary-ink transition-colors py-1"
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="hover:text-primary-ink transition-colors py-1 cursor-pointer"
                >
                  Contact
                </button>
              </nav>
            </div>

            <div className="mt-8 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-muted">
              <p>
                © {new Date().getFullYear()} {profileData.fullName} ({profileData.brandName}.). All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="font-medium text-ink-muted hover:text-primary-ink transition-colors cursor-pointer"
                >
                  {theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
                </button>
              </div>
            </div>
          </div>
        </footer>

        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
