import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback('');

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setStatus('error');
      setFeedback('Please enter your name (at least 2 characters).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus('error');
      setFeedback('Please write a message of at least 10 characters.');
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: form.subject.trim() || 'Portfolio Inquiry',
          message: trimmedMessage,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus('error');
        setFeedback(
          data.error ||
            'Unable to send message right now. You can reach me directly at sanjivanee244@gmail.com.'
        );
        return;
      }

      setStatus('success');
      setFeedback(
        data.message ||
          `Thank you, ${trimmedName}. Your message has been recorded — I will respond to ${trimmedEmail} shortly.`
      );
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback('Network error while sending. Please email sanjivanee244@gmail.com directly.');
    }
  };

  return (
    <section id="contact" className="relative bg-[#F2F0E9] text-[#171916] py-20 lg:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 right-0 w-72 h-full manga-halftone opacity-70 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#52544D] mb-3">
                06 · 連絡 · Next Arc
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.1] text-[#171916] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Have an interesting opportunity or idea? Let&apos;s connect.
              </h2>
              <p className="text-base text-[#3A3C36] leading-relaxed">
                Open to software engineering, backend, full-stack, and applied AI internships or
                entry-level roles.
              </p>
            </div>

            <div className="border-t border-[#171916]/20 divide-y divide-[#171916]/15 text-sm">
              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-[#52544D] mb-0.5">
                    Email
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[#171916] hover:underline underline-offset-4"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#171916] text-xs font-semibold hover:bg-[#171916] hover:text-[#F2F0E9] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#5b7520]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-[#52544D] mb-0.5">
                    LinkedIn
                  </span>
                  <span className="text-[#3A3C36]">Sanjivanee Todakar</span>
                </div>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#171916] hover:underline underline-offset-4"
                >
                  <span>Connect</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-xs font-mono uppercase tracking-wider text-[#52544D] mb-0.5">
                    GitHub
                  </span>
                  <span className="text-[#3A3C36]">@{PROFILE.githubHandle}</span>
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#171916] hover:underline underline-offset-4"
                >
                  <span>Follow</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Manga-Framed Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border-[1.5px] border-[#171916] panel-ink p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[#52544D] mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 bg-[#F2F0E9]/60 border border-[#171916]/30 text-sm text-[#171916] placeholder:text-[#787A72] focus:border-[#171916] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[#52544D] mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 bg-[#F2F0E9]/60 border border-[#171916]/30 text-sm text-[#171916] placeholder:text-[#787A72] focus:border-[#171916] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-[#52544D] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Internship opportunity / Project collaboration"
                  className="w-full px-3.5 py-2.5 bg-[#F2F0E9]/60 border border-[#171916]/30 text-sm text-[#171916] placeholder:text-[#787A72] focus:border-[#171916] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[#52544D] mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Share role details, team context, or project scope..."
                  className="w-full px-3.5 py-2.5 bg-[#F2F0E9]/60 border border-[#171916]/30 text-sm text-[#171916] placeholder:text-[#787A72] focus:border-[#171916] focus:outline-none resize-y"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`p-3.5 text-sm border ${
                    status === 'success'
                      ? 'bg-[#B8D66A]/30 border-[#171916] text-[#171916]'
                      : 'bg-[#171916] border-[#171916] text-[#F2F0E9]'
                  }`}
                >
                  {feedback}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#B8D66A] text-[#171916] border-[1.5px] border-[#171916] panel-ink-sm text-sm font-semibold hover:-translate-x-0.5 hover:-translate-y-0.5 disabled:opacity-60 transition-transform cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>

                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    form.subject || 'Connecting via Portfolio'
                  )}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52544D] hover:text-[#171916] underline underline-offset-4"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open in Email Client</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
