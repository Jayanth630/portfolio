import { useState } from 'react';
import { Award, Calendar } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';

type FilterType = 'All' | CertificationItem['category'];

export function CertificationsSection() {
  const [filter, setFilter] = useState<FilterType>('All');

  const filtered =
    filter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter);

  return (
    <section id="certifications" className="border-t border-white/6 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Verified Credentials
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Certifications
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
              Continuous upskilling across Salesforce Agentforce, Large Language Models, Generative
              AI, and Python programming.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['All', 'GenAI & LLMs', 'Cloud & Agents', 'Programming'] as FilterType[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    filter === cat
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {filtered.map((cert) => (
            <div
              key={cert.title}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                    <Award className="h-3 w-3" />
                    {cert.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold leading-snug text-white sm:text-lg">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-xs">
                <span className="text-slate-400">Issued by</span>
                <span className="font-mono font-semibold text-slate-200">{cert.issuer}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
