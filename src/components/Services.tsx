import {
  Database,
  Globe,
  Monitor,
  Palette,
  Plug,
  Server,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

function getServiceIcon(iconName: ServiceItem['iconName']) {
  switch (iconName) {
    case 'smartphone':
      return Smartphone;
    case 'globe':
      return Globe;
    case 'monitor':
      return Monitor;
    case 'server':
      return Server;
    case 'database':
      return Database;
    case 'plug':
      return Plug;
    case 'wrench':
      return Wrench;
    case 'palette':
      return Palette;
  }
}

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28 overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-1/4 h-80 w-80 rounded-full bg-purple-700/15 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Android &amp; Web"
            highlight="Development Services"
            description="End-to-end mobile and web development services tailored for startups, organizations, and growing businesses."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = getServiceIcon(service.iconName);

            return (
              <Reveal key={service.title} delayMs={idx * 55}>
                <article className="group flex h-full flex-col justify-between rounded-2xl glass-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/45 hover:shadow-[0_20px_45px_-15px_rgba(168,85,247,0.3)]">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-700/40 to-amber-500/20 border border-amber-400/30 text-amber-300 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white group-hover:text-amber-200 transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300/85 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-purple-950/60 border border-purple-500/20 px-2.5 py-1 text-[11px] font-mono text-purple-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
