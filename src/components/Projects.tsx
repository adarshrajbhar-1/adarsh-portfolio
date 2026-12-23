import {
  CheckCircle2,
  Globe,
  HeartHandshake,
  Image,
  Monitor,
  Radio,
  Smartphone,
  Sparkles,
  UserCheck,
  Users,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import { MANGOBITE_PROJECT, NGO_WEBSITE_PROJECT } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  const [activeMangoShotId, setActiveMangoShotId] = useState(
    MANGOBITE_PROJECT.screenshots[0].id,
  );
  const [activeNgoShotId, setActiveNgoShotId] = useState(
    NGO_WEBSITE_PROJECT.screenshots[0].id,
  );

  const activeMangoShot =
    MANGOBITE_PROJECT.screenshots.find((s) => s.id === activeMangoShotId) ??
    MANGOBITE_PROJECT.screenshots[0];

  const activeNgoShot =
    NGO_WEBSITE_PROJECT.screenshots.find((s) => s.id === activeNgoShotId) ??
    NGO_WEBSITE_PROJECT.screenshots[0];

  return (
    <section id="projects" className="relative py-24 sm:py-28 overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-amber-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute left-0 bottom-1/4 h-96 w-96 rounded-full bg-purple-700/15 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="My Projects"
            title="Featured"
            highlight="Projects"
            description="Showcasing mobile and web development work — from real-time Android social experiences to responsive non-profit web platforms."
          />
        </Reveal>

        <div className="space-y-12">
          {/* Project 1: MangoBite Android Application */}
          <Reveal delayMs={60}>
            <article className="rounded-3xl glass-card-gold p-6 sm:p-10 lg:p-12 overflow-hidden">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                {/* Left: Project Details */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1 text-xs font-mono text-amber-300">
                      <Smartphone className="h-3.5 w-3.5" />
                      {MANGOBITE_PROJECT.badge}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-900/40 px-3.5 py-1 text-xs font-mono text-purple-200">
                      <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                      {MANGOBITE_PROJECT.status}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
                    {MANGOBITE_PROJECT.title}
                  </h3>
                  <p className="mt-1.5 font-display text-lg sm:text-xl font-medium text-gold-gradient">
                    {MANGOBITE_PROJECT.subtitle}
                  </p>

                  <p className="mt-5 text-slate-300/90 leading-relaxed">
                    {MANGOBITE_PROJECT.introduction}
                  </p>

                  {/* Features List */}
                  <div className="mt-7">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-amber-300/90 mb-3.5">
                      Key Application Features
                    </h4>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {MANGOBITE_PROJECT.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-300/90"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Stack */}
                  <div className="mt-8">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-purple-300/90 mb-3">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {MANGOBITE_PROJECT.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-purple-500/25 bg-[#120e21] px-3 py-1.5 text-xs font-mono text-slate-200 hover:border-amber-400/45 hover:text-amber-200 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Android Device Mockup & Screenshot Placeholders */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="relative w-full max-w-[300px] rounded-[2.5rem] border-2 border-amber-400/40 bg-gradient-to-b from-[#17112b] via-[#0c0916] to-[#06050a] p-4 shadow-[0_25px_70px_-15px_rgba(109,40,217,0.5)]">
                    <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-[#06050a] border border-white/10 flex items-center justify-center">
                      <span className="h-1.5 w-8 rounded-full bg-purple-500/40" />
                    </div>

                    <div className="rounded-[1.75rem] border border-purple-500/25 bg-[#090711] p-4 min-h-[340px] flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-bold text-gold-gradient">
                            MangoBite
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-600/25 border border-purple-400/30 px-2.5 py-0.5 text-[10px] font-mono text-purple-200">
                            <Radio className="h-3 w-3 text-amber-400" />
                            Android UI
                          </span>
                        </div>

                        <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-amber-400/35 bg-gradient-to-br from-purple-950/50 to-[#0d0a18] p-5 text-center min-h-[190px]">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-300 mb-3">
                            {activeMangoShot.id === 'live-stream' ? (
                              <Radio className="h-6 w-6" />
                            ) : activeMangoShot.id === 'video-audio-call' ? (
                              <Video className="h-6 w-6" />
                            ) : (
                              <UserCheck className="h-6 w-6" />
                            )}
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300/80">
                            {activeMangoShot.badge}
                          </span>
                          <p className="mt-1.5 font-display text-base font-semibold text-white">
                            {activeMangoShot.label}
                          </p>
                          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                            {activeMangoShot.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Image className="h-3.5 w-3.5 text-amber-400" />
                          Screenshot Placeholder
                        </span>
                        <span className="font-mono text-purple-300">9:16</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {MANGOBITE_PROJECT.screenshots.map((shot, idx) => {
                      const isSelected = shot.id === activeMangoShot.id;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          onClick={() => setActiveMangoShotId(shot.id)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-mono transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#d4af37] to-[#f3d97d] text-[#08060d] font-semibold'
                              : 'border border-purple-500/30 bg-[#0e0b19] text-slate-300 hover:border-amber-400/40'
                          }`}
                        >
                          Screen 0{idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Project 2: NGO Website Development */}
          <Reveal delayMs={100}>
            <article className="rounded-3xl glass-card p-6 sm:p-10 lg:p-12 overflow-hidden border border-purple-500/30 hover:border-amber-400/40 transition-colors">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                {/* Left: Browser / Responsive Web Mockup */}
                <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-center">
                  <div className="w-full rounded-2xl border border-purple-500/35 bg-gradient-to-b from-[#151027] via-[#0b0914] to-[#06050a] p-3.5 shadow-[0_25px_70px_-15px_rgba(109,40,217,0.4)]">
                    {/* Browser Chrome Bar */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                      </div>
                      <span className="rounded-md bg-[#07050c] border border-white/10 px-3 py-1 text-[10px] font-mono text-slate-400">
                        ngo-website-preview
                      </span>
                      <Monitor className="h-3.5 w-3.5 text-amber-300/80" />
                    </div>

                    {/* Screen Preview Content */}
                    <div className="rounded-xl border border-purple-500/20 bg-[#090711] p-5 min-h-[280px] flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-amber-300">
                          <Sparkles className="h-3.5 w-3.5" />
                          NGO Website Layout
                        </span>
                        <span className="rounded-full bg-purple-600/25 border border-purple-400/30 px-2.5 py-0.5 text-[10px] font-mono text-purple-200">
                          Responsive
                        </span>
                      </div>

                      <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-amber-400/35 bg-gradient-to-br from-purple-950/50 to-[#0d0a18] p-5 text-center min-h-[165px]">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600/20 border border-purple-400/35 text-amber-300 mb-3">
                          {activeNgoShot.id === 'ngo-about-mission' ? (
                            <Globe className="h-6 w-6" />
                          ) : activeNgoShot.id === 'ngo-activities-donation' ? (
                            <HeartHandshake className="h-6 w-6" />
                          ) : (
                            <Users className="h-6 w-6" />
                          )}
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300/80">
                          {activeNgoShot.badge}
                        </span>
                        <p className="mt-1.5 font-display text-base font-semibold text-white">
                          {activeNgoShot.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                          {activeNgoShot.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Image className="h-3.5 w-3.5 text-amber-400" />
                          Website Placeholder
                        </span>
                        <span className="font-mono text-purple-300">Desktop &amp; Mobile</span>
                      </div>
                    </div>
                  </div>

                  {/* Preview Switcher Tabs */}
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {NGO_WEBSITE_PROJECT.screenshots.map((shot, idx) => {
                      const isSelected = shot.id === activeNgoShot.id;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          onClick={() => setActiveNgoShotId(shot.id)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-mono transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#d4af37] to-[#f3d97d] text-[#08060d] font-semibold'
                              : 'border border-purple-500/30 bg-[#0e0b19] text-slate-300 hover:border-amber-400/40'
                          }`}
                        >
                          View 0{idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: NGO Website Details */}
                <div className="lg:col-span-7 order-1 lg:order-2">
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3.5 py-1 text-xs font-mono text-amber-300">
                      <Globe className="h-3.5 w-3.5" />
                      {NGO_WEBSITE_PROJECT.badge}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-900/40 px-3.5 py-1 text-xs font-mono text-purple-200">
                      <span className="h-2 w-2 rounded-full bg-purple-400" />
                      {NGO_WEBSITE_PROJECT.status}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
                    {NGO_WEBSITE_PROJECT.title}
                  </h3>
                  <p className="mt-1.5 font-display text-lg sm:text-xl font-medium text-gold-gradient">
                    {NGO_WEBSITE_PROJECT.subtitle}
                  </p>

                  <p className="mt-5 text-slate-300/90 leading-relaxed">
                    {NGO_WEBSITE_PROJECT.introduction}
                  </p>

                  <div className="mt-7">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-amber-300/90 mb-3.5">
                      Website Sections &amp; Capabilities
                    </h4>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {NGO_WEBSITE_PROJECT.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-slate-300/90"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-purple-300/90 mb-3">
                      Technology Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {NGO_WEBSITE_PROJECT.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-purple-500/25 bg-[#120e21] px-3 py-1.5 text-xs font-mono text-slate-200 hover:border-amber-400/45 hover:text-amber-200 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
