import { Menu, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/portfolioData';

interface NavbarProps {
  onNavigateHome?: () => void;
}

export function Navbar({ onNavigateHome }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      let current = 'hero';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    if (onNavigateHome) {
      onNavigateHome();
      window.setTimeout(() => {
        const target = document.querySelector(href);
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06050a]/85 backdrop-blur-xl border-b border-purple-500/20 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#hero"
          onClick={() => handleLinkClick('#hero')}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xl"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#19122d] to-[#0b0913] border border-amber-400/40 shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-transform duration-300 group-hover:scale-105">
            <span className="font-display text-base font-bold text-gold-gradient">AR</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-white group-hover:text-amber-200 transition-colors whitespace-nowrap">
              Adarsh Rajbhar
            </span>
            <span className="text-[11px] font-mono text-purple-300/80 hidden lg:block whitespace-nowrap">
              Android App &amp; Web Developer
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-purple-500/20 bg-[#0d0b16]/75 px-2 py-1.5 backdrop-blur-md">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-700/80 to-purple-900/80 text-amber-200 border border-amber-400/30 shadow-[0_0_16px_rgba(168,85,247,0.3)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => handleLinkClick('#contact')}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3d97d] to-[#c49b28] px-5 py-2.5 text-sm font-semibold text-[#09070f] shadow-[0_0_24px_rgba(212,175,55,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_32px_rgba(212,175,55,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center rounded-xl border border-purple-500/30 bg-[#120e21]/90 p-2.5 text-slate-200 hover:border-amber-400/40 hover:text-amber-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="md:hidden mx-4 mt-3 rounded-2xl glass-card-gold p-4 animate-fade-up">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-purple-800/40 text-amber-200 border border-amber-400/30'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => handleLinkClick('#contact')}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f3d97d] px-4 py-2.5 text-sm font-semibold text-[#09070f]"
            >
              <Sparkles className="h-4 w-4" />
              Let&apos;s Talk
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
