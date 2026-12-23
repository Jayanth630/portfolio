import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import emailjs from '@emailjs/browser';

export function ContactSection() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const copyValue = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

const [sending, setSending] = useState(false);
const [errorNotice, setErrorNotice] = useState('');


const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setSending(true);
  setSentNotice(false);
  setErrorNotice('');

  try {
    await emailjs.send(
      'service_f20xgmi',
      'template_0v0op28',
      {
        from_name: senderName,
        email: senderEmail,
        subject: 'Portfolio Contact Message',
        message: message,
        to_email: PROFILE.email,
      },
      {
        publicKey: '4ZzzoEXB8zUpxpesk',
      }
    );

    setSentNotice(true);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  } catch (error) {
    console.error('EmailJS error:', error);
    setErrorNotice('Message could not be sent. Please try again.');
  } finally {
    setSending(false);
  }
};


  return (
    <section id="contact" className="border-t border-white/6 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Let&apos;s Connect
            </p>
            <h2 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to contribute to your engineering team.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Looking for entry-level Software Engineering, Python Backend, or AI/ML roles where I
              can build dependable APIs, intelligent workflows, and clean user-facing systems.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#0B0F17] px-4 py-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">Email</p>
                    <p className="font-mono text-xs text-white sm:text-sm">{PROFILE.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, 'email')}
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-300"
                  aria-label="Copy email"
                >
                  {copied === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/8 bg-[#0B0F17] px-4 py-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-slate-400">Phone</p>
                    <p className="font-mono text-xs text-white sm:text-sm">{PROFILE.phone}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phone, 'phone')}
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-300"
                  aria-label="Copy phone number"
                >
                  {copied === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-[#0B0F17] px-4 py-3">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Location</p>
                  <p className="text-xs text-white sm:text-sm">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-emerald-500/40 hover:text-white"
              >
                <Github className="h-4 w-4 text-emerald-400" />
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-emerald-500/40 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-emerald-400" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-bold text-white">Send Me a Message</h3>
              <p className="mt-2 text-sm text-slate-300">
                Have a question or opportunity? Send me a message directly.
              </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Hiring Manager"
                    className="w-full rounded-xl border border-white/10 bg-[#06080C] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#06080C] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, team, or project opportunity..."
                  className="w-full rounded-xl border border-white/10 bg-[#06080C] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
                {sentNotice && (
                  <span className="text-sm text-emerald-400">
                    Message sent successfully!
                  </span>
                )}

                {errorNotice && (
                  <span className="text-sm text-red-400">
                   {errorNotice}
                 </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
