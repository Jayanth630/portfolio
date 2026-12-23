import { useState } from 'react';
import { Code2, Cpu, Database, Layers, Server, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  backend: Server,
  'ai-ml': Cpu,
  database: Database,
  frontend: Layers,
  core: Terminal,
};

const ACCENT_STYLES: Record<string, string> = {
  emerald: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
  cyan: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-300',
  violet: 'border-violet-500/25 bg-violet-500/10 text-violet-300',
  amber: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
  sky: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
  slate: 'border-white/12 bg-white/5 text-slate-200',
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="border-t border-white/6 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Technical Arsenal
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Skills & Core Foundations
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Backend development, relational & NoSQL databases, and Applied AI/ML capabilities
              backed by core computer science fundamentals.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selectedCategory === 'all'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              All Areas
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const pillStyle = ACCENT_STYLES[category.accent] ?? ACCENT_STYLES.slate;

            return (
              <div
                key={category.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">{category.label}</h3>
                    <p className="font-mono text-[11px] text-slate-400">
                      {category.items.length} technologies
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-medium ${pillStyle}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
