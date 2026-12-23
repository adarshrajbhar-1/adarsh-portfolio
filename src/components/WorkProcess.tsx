import { WORK_PROCESS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function WorkProcess() {
  return (
    <section id="process" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Work Process"
            title="From Idea to"
            highlight="Final Delivery"
            description="A structured, transparent five-step workflow designed to keep every mobile project clear, predictable, and high quality."
          />
        </Reveal>

        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-11 left-8 right-8 h-px bg-gradient-to-r from-purple-500/20 via-amber-400/50 to-purple-500/20" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {WORK_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 75}>
                <div className="group relative h-full rounded-2xl glass-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/45">
                  <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1b1433] to-[#0c0916] border border-amber-400/45 font-mono text-sm font-bold text-amber-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] group-hover:scale-110 transition-transform">
                    {item.step}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white group-hover:text-amber-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
