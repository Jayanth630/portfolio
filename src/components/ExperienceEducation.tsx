import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/portfolioData';

export function ExperienceEducation() {
  return (
    <section id="experience" className="border-t border-white/6 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Background & Trajectory
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience & Education
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Experience Column */}
          <div>
            <div className="mb-6 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <Briefcase className="h-4 w-4" />
              </div>
              <h3 className="text-xl font-bold text-white">Industry Internships</h3>
            </div>

            <div className="relative space-y-6 border-l border-white/10 pl-6">
              {EXPERIENCES.map((exp) => (
                <article
                  key={`${exp.company}-${exp.period}`}
                  className="glass-panel glass-panel-hover relative rounded-2xl p-5 sm:p-6"
                >
                  <span className="absolute top-7 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-emerald-400 bg-[#07090D]" />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      {exp.tag}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="mt-3 text-lg font-bold text-white">{exp.role}</h4>
                  <p className="text-sm font-medium text-emerald-300">{exp.company}</p>

                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" />
                    {exp.location}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="mb-6 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="text-xl font-bold text-white">Academic Foundation</h3>
            </div>

            <div className="relative space-y-6 border-l border-white/10 pl-6">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.degree}
                  className="glass-panel glass-panel-hover relative rounded-2xl p-5 sm:p-6"
                >
                  <span className="absolute top-7 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-cyan-400 bg-[#07090D]" />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                      GPA: {edu.gpa}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="mt-3 text-base font-bold leading-snug text-white sm:text-lg">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-cyan-300">{edu.institution}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" />
                    {edu.location}
                  </p>

                  <p className="mt-4 rounded-xl border border-white/6 bg-white/[0.02] p-3 text-xs leading-relaxed text-slate-300">
                    <span className="font-mono text-slate-400">Coursework & Focus:</span>{' '}
                    {edu.focus}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
