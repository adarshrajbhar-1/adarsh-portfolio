import { Globe, Layers, Smartphone, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const PILLARS = [
  {
    icon: Smartphone,
    title: 'Android App Development',
    description:
      'Building native Android applications using Kotlin, Java, Android Studio, and Jetpack Compose with smooth UI and real-time features.',
  },
  {
    icon: Globe,
    title: 'Modern Web Development',
    description:
      'Crafting responsive, accessible, SEO-friendly websites using React, TypeScript, JavaScript, HTML, CSS, and Tailwind CSS.',
  },
  {
    icon: Layers,
    title: 'Full-Stack & Database Integration',
    description:
      'Connecting mobile and web frontends to Node.js, Express.js, MongoDB, Firebase, and structured REST APIs.',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Building Modern"
            highlight="Mobile & Web Products"
            description="Passionate about turning ideas into sleek Android applications, responsive websites, and dependable digital products."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="h-full rounded-3xl glass-card-gold p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/10 border border-amber-400/25 px-3.5 py-1 text-xs font-mono text-amber-300 mb-5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Android App &amp; Web Developer
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                  Adarsh Rajbhar — Crafting intuitive apps &amp; websites with precision.
                </h3>
                <p className="mt-5 text-slate-300/90 leading-relaxed">
                  I am an Android App and Web Developer focused on building modern mobile
                  applications, responsive websites, and complete digital products. Whether
                  developing native Android experiences or clean web interfaces, I prioritize
                  performance, usability, and visual polish.
                </p>
                <p className="mt-4 text-slate-300/80 leading-relaxed">
                  On mobile, I work with Kotlin, Java, Android Studio, and Jetpack Compose; on the
                  web, I build with React, TypeScript, HTML, CSS, and Tailwind CSS — backed by
                  Node.js, Express.js, MongoDB, Firebase, and REST APIs.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-gold-gradient">
                    Android
                  </p>
                  <p className="text-xs text-slate-400 mt-1">Kotlin &amp; Compose</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-purple-300">
                    Web
                  </p>
                  <p className="text-xs text-slate-400 mt-1">React &amp; TypeScript</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-gold-gradient">
                    Backend
                  </p>
                  <p className="text-xs text-slate-400 mt-1">Node, Mongo &amp; Firebase</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 flex flex-col gap-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delayMs={idx * 90}>
                  <div className="group rounded-2xl glass-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-700/40 to-amber-500/20 border border-amber-400/30 text-amber-300 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-display text-lg font-semibold text-white group-hover:text-amber-200 transition-colors">
                          {pillar.title}
                        </h4>
                        <p className="mt-1.5 text-sm text-slate-300/85 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
