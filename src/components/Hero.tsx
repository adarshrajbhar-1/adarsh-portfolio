import { ArrowRight, Code2, Cpu, Smartphone, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const ROLES = [
  'Android App & Web Developer',
  'Kotlin & Jetpack Compose Builder',
  'React & TypeScript Web Creator',
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Ambient Futuristic Background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-purple-700/25 blur-[140px] animate-pulse-glow" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-amber-500/12 blur-[140px] animate-pulse-glow" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06050a] to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Intro */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/30 bg-purple-950/50 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-amber-300 mb-6 animate-fade-up">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>Available for Android &amp; Web Projects</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08] animate-fade-up">
              Hi, I&apos;m{' '}
              <span className="text-gold-shimmer block sm:inline">Adarsh Rajbhar</span>
            </h1>

            <div className="mt-5 flex items-center justify-center lg:justify-start gap-2.5 min-h-[2.25rem]">
              <span className="h-0.5 w-6 bg-gradient-to-r from-amber-400 to-purple-500 rounded-full hidden sm:inline-block" />
              <p
                key={roleIndex}
                className="font-display text-lg sm:text-2xl font-medium text-purple-200 animate-fade-up"
              >
                {ROLES[roleIndex]}
              </p>
            </div>

            <p className="mt-6 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-300/90 leading-relaxed">
              I build modern Android applications and responsive web platforms powered by{' '}
              <span className="text-amber-200 font-medium">Kotlin &amp; Jetpack Compose</span>,{' '}
              <span className="text-amber-200 font-medium">React &amp; TypeScript</span>, and
              scalable Node.js backends — combining dark-mode luxury with dependable performance.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3d97d] to-[#c49b28] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#08060d] shadow-[0_0_30px_rgba(212,175,55,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(212,175,55,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-purple-500/40 bg-[#120e21]/80 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-amber-400/50 hover:bg-purple-950/60 hover:text-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Get in Touch
              </a>
            </div>

            {/* Quick Tech Strip */}
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-mono text-slate-400">
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
                Kotlin &amp; Jetpack Compose
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
                React &amp; TypeScript
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
                Node.js &amp; MongoDB
              </span>
              <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
                Firebase &amp; REST APIs
              </span>
            </div>
          </div>

          {/* Right Profile Visual Area */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 flex items-center justify-center">
              {/* Outer Rotating Orbital Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-amber-400/25 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-purple-500/30" />

              {/* Profile Card / Placeholder */}
              <div className="relative z-10 flex h-60 w-60 sm:h-72 sm:w-72 flex-col items-center justify-center rounded-[2rem] glass-card-gold p-6 text-center shadow-[0_25px_70px_-15px_rgba(109,40,217,0.45)] animate-float">
                <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full bg-gradient-to-br from-purple-700/40 via-[#151026] to-amber-500/20 border-2 border-amber-400/50 shadow-[0_0_35px_rgba(212,175,55,0.25)]">
                  <span className="font-display text-4xl sm:text-5xl font-bold text-gold-gradient">
                    AR
                  </span>
                  <span
                    title="Profile photo placeholder"
                    className="absolute -bottom-1 right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#06050a] border border-amber-400/60"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  </span>
                </div>

                <p className="mt-4 font-display text-lg font-bold text-white">
                  Adarsh Rajbhar
                </p>
                <p className="mt-0.5 text-xs font-mono text-amber-300/90">
                  Android App &amp; Web Developer
                </p>
                <span className="mt-3 rounded-full border border-purple-400/25 bg-purple-950/60 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-slate-300">
                  Profile Image Area
                </span>
              </div>

              {/* Floating Badges */}
              <div className="absolute -left-2 sm:-left-6 top-8 z-20 flex items-center gap-2 rounded-2xl glass-card px-3.5 py-2 text-xs font-medium text-amber-200 shadow-lg">
                <Smartphone className="h-4 w-4 text-amber-400" />
                <span>Android Native</span>
              </div>

              <div className="absolute -right-3 sm:-right-10 bottom-4 z-20 flex items-center gap-2 rounded-2xl glass-card px-3.5 py-2 text-xs font-medium text-purple-200 shadow-lg">
                <Code2 className="h-4 w-4 text-purple-400" />
                <span>Jetpack Compose</span>
              </div>

              <div className="hidden sm:flex absolute left-6 -bottom-3 z-20 items-center gap-2 rounded-2xl glass-card px-3.5 py-2 text-xs font-medium text-slate-200 shadow-lg">
                <Cpu className="h-4 w-4 text-amber-400" />
                <span>Full-Stack APIs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
