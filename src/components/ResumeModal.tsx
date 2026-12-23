import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/12 bg-[#0B0F17] p-6 text-slate-200 shadow-2xl sm:p-8 print:max-h-none print:border-none print:bg-white print:text-black print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4 print:hidden">
          <span className="font-mono text-xs text-emerald-400">
            CV_PREVIEW · {PROFILE.name.toUpperCase()}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
              aria-label="Close resume modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Header */}
        <div className="border-b border-white/10 pb-4 print:border-slate-300">
          <h2 className="text-2xl font-bold text-white print:text-black">{PROFILE.name}</h2>
          <p className="mt-1 text-xs text-slate-400 print:text-slate-700">
            {PROFILE.phone} · {PROFILE.email} · {PROFILE.location}
          </p>
        </div>

        {/* Objective */}
        <div className="mt-4">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Career Objective
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 print:text-slate-700">
            {PROFILE.objective}
          </p>
        </div>

        {/* Skills */}
        <div className="mt-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Skills
          </h3>
          <div className="mt-2 space-y-1 text-xs text-slate-300 print:text-slate-700">
            {SKILL_CATEGORIES.map((cat) => (
              <p key={cat.id}>
                <strong className="text-white print:text-black">{cat.label}:</strong>{' '}
                {cat.items.join(', ')}
              </p>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div className="mt-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Projects
          </h3>
          <div className="mt-2 space-y-3">
            {PROJECTS.map((proj) => (
              <div key={proj.id}>
                <p className="text-xs font-bold text-white print:text-black">
                  {proj.title} — {proj.subtitle}{' '}
                  <span className="font-normal text-slate-400">({proj.stack.join(', ')})</span>
                </p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-300 print:text-slate-700">
                  {proj.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mt-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Experience
          </h3>
          <div className="mt-2 space-y-3">
            {EXPERIENCES.map((exp) => (
              <div key={exp.company}>
                <div className="flex justify-between text-xs font-bold text-white print:text-black">
                  <span>
                    {exp.role} — {exp.company}
                  </span>
                  <span className="font-normal text-slate-400 print:text-slate-600">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-300 print:text-slate-700">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mt-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Education
          </h3>
          <div className="mt-2 space-y-2 text-xs text-slate-300 print:text-slate-700">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="flex justify-between gap-4">
                <div>
                  <p className="font-bold text-white print:text-black">{edu.degree}</p>
                  <p>
                    {edu.institution} · GPA: {edu.gpa}
                  </p>
                </div>
                <span className="shrink-0 text-slate-400 print:text-slate-600">{edu.period}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 print:text-slate-800">
            Certifications
          </h3>
          <div className="mt-2 space-y-1 text-xs text-slate-300 print:text-slate-700">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="flex justify-between gap-4">
                <span>
                  <strong className="text-white print:text-black">{cert.title}</strong> —{' '}
                  {cert.issuer}
                </span>
                <span className="shrink-0 text-slate-400 print:text-slate-600">{cert.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
