import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Server,
  Cpu,
  Database,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="top" className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {PROFILE.availability}
          </div>

          <h1 className="font-[var(--font-display)] text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {PROFILE.name}
          </h1>

          <p className="mt-4 bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
            {PROFILE.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {PROFILE.location}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'email')}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-200"
              title="Copy email address"
            >
              {copiedField === 'email' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-slate-400" />
              )}
              {PROFILE.email}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              Explore Interactive Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-500/40 hover:bg-emerald-500/10"
            >
              <FileText className="h-4 w-4 text-emerald-400" />
              View Full Resume
            </button>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-emerald-500/40 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-emerald-500/40 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column — Telemetry / Engineering Profile Card */}
        <div className="lg:col-span-5">
          <div className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-white/8 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  engineer_profile.json
                </span>
              </div>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                READY
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {PROFILE.quickStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/6 bg-white/[0.025] p-3"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 rounded-xl border border-white/6 bg-[#06080C] p-4 font-mono text-xs">
                <div className="flex items-center gap-2 text-slate-400">
                  <Cpu className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-slate-300">focus:</span>
                  <span className="text-emerald-300">AI/ML · GenAI · NLP</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Server className="h-3.5 w-3.5 text-cyan-400" />
                  <span className="text-slate-300">backend:</span>
                  <span className="text-cyan-300">Python · Flask · REST APIs</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Database className="h-3.5 w-3.5 text-amber-400" />
                  <span className="text-slate-300">data:</span>
                  <span className="text-amber-300">SQLite · MySQL · MongoDB</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                  <span className="text-slate-300">credential:</span>
                  <span className="text-violet-300">Salesforce Agentforce</span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-400">
                <span className="font-mono text-emerald-400">$ summary:</span> Building practical
                software systems combining clean RESTful backends, relational databases, and
                modern AI tooling.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
