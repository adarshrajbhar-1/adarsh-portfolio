import {
  Code2,
  Database,
  FileCode2,
  Globe,
  Layout,
  Server,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { SKILLS, type SkillItem } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

type CategoryFilter = 'All' | 'Mobile & Android' | 'Web & Frontend' | 'Backend & Data';

function getSkillIcon(name: string) {
  switch (name) {
    case 'Kotlin':
    case 'Java':
      return Code2;
    case 'Android Studio':
    case 'Jetpack Compose':
      return Smartphone;
    case 'React':
    case 'TypeScript':
    case 'JavaScript':
      return Globe;
    case 'HTML':
    case 'CSS':
      return FileCode2;
    case 'Tailwind CSS':
      return Layout;
    case 'Firebase':
    case 'MongoDB':
      return Database;
    case 'Node.js':
    case 'Express.js':
      return Server;
    default:
      return Terminal;
  }
}

export function Skills() {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const filteredSkills: SkillItem[] =
    filter === 'All' ? SKILLS : SKILLS.filter((skill) => skill.category === filter);

  const categories: CategoryFilter[] = [
    'All',
    'Mobile & Android',
    'Web & Frontend',
    'Backend & Data',
  ];

  return (
    <section id="skills" className="relative py-24 sm:py-28 overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-purple-800/12 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Core"
            highlight="Technology Stack"
            description="A versatile mobile, web, and backend toolkit for building complete Android applications and modern websites."
          />
        </Reveal>

        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  active
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#f3d97d] text-[#08060d] font-semibold shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                    : 'border border-purple-500/25 bg-[#0e0b19] text-slate-300 hover:border-amber-400/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {filteredSkills.map((skill, idx) => {
            const Icon = getSkillIcon(skill.name);
            const isGold = skill.accent === 'gold';

            return (
              <Reveal key={skill.name} delayMs={idx * 35}>
                <article className="group relative h-full rounded-2xl glass-card p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/45 hover:shadow-[0_18px_40px_-15px_rgba(212,175,55,0.22)]">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${
                        isGold
                          ? 'border-amber-400/35 bg-amber-400/10 text-amber-300'
                          : 'border-purple-400/35 bg-purple-600/15 text-purple-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] font-mono text-slate-400">
                      {skill.level}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-white group-hover:text-amber-200 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-300/80 leading-relaxed">
                    {skill.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
