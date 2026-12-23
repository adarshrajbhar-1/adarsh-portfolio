import { Briefcase, Code2, Globe, Share2 } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

interface FooterProps {
  onShowNotFoundPreview: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onShowNotFoundPreview }: FooterProps) {

  const socialItems = [
    { label: 'GitHub', icon: Code2, note: 'Placeholder' },
    { label: 'LinkedIn', icon: Briefcase, note: 'Placeholder' },
    { label: 'Fiverr', icon: Globe, note: 'Placeholder' },
    { label: 'Social', icon: Share2, note: 'Placeholder' },
  ];

  return (
    <footer className="relative border-t border-purple-500/20 bg-[#050409] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#130f24] border border-amber-400/40">
                <span className="font-display text-base font-bold text-gold-gradient">AR</span>
              </div>
              <div>
                <p className="font-display text-base font-semibold text-white">Adarsh Rajbhar</p>
                <p className="text-xs text-slate-400">Android App &amp; Web Developer</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm text-slate-400 leading-relaxed">
              Crafting modern Android applications, responsive websites, and digital products with
              clean architecture and reliable backend integration.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-sm text-slate-400 hover:text-amber-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onShowNotFoundPreview}
              className="text-sm text-slate-500 hover:text-purple-300 transition-colors cursor-pointer"
            >
              404 Page
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            {socialItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href="#contact"
                  title={`${item.label} (${item.note})`}
                  aria-label={`${item.label} profile placeholder`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/25 bg-[#0e0b1a] text-slate-300 hover:border-amber-400/50 hover:text-amber-300 hover:-translate-y-0.5 transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-slate-500">
          <p>&copy; {CURRENT_YEAR} Adarsh Rajbhar. All rights reserved.</p>
          <p className="font-mono text-slate-500">
            Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
