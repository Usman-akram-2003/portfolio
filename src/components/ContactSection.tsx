import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const PROJECT_TYPES = ['Android App', 'Flutter App', 'Cross-Platform Sync', 'Full App Build'];
const CURRENT_YEAR = new Date().getFullYear();

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 rounded-[34px] border border-black/[0.06] bg-[#F5F5F7] p-8 sm:p-12 lg:grid-cols-12 lg:p-14">
          {/* Left intro & direct email */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
                Get in Touch
              </p>
              <h2 className="mt-2.5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#1D1D1F] sm:text-[40px]">
                Have an app idea worth{' '}
                <span className="font-serif font-normal italic">building?</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[#6E6E73]">
                Whether you’re looking for a mobile app developer for an Android or Flutter product,
                collaborating on an academic/startup build, or hiring for a software engineering role—I’d
                love to connect.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="text-[12.5px] font-medium text-[#86868B]">Direct Email</div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white px-4 py-2.5 text-[14px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#1D1D1F] hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3.5 py-2.5 text-[13px] font-medium text-[#424245] transition-colors hover:bg-black/5"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right concise form */}
          <div className="rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)] sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                  Message received, {name.split(' ')[0]}.
                </h3>
                <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-[#6E6E73]">
                  Thanks for reaching out about your <strong>{selectedType}</strong> project. I
                  typically reply within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-6 cursor-pointer rounded-full border border-black/[0.1] px-5 py-2 text-[13.5px] font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[12.5px] font-medium text-[#6E6E73]">
                    What are we building?
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = selectedType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedType(type)}
                          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-all ${
                            active
                              ? 'bg-[#1D1D1F] text-white'
                              : 'bg-[#F5F5F7] text-[#424245] hover:bg-black/8'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-[12.5px] font-medium text-[#6E6E73]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-[#FBFBFD] px-3.5 py-2.5 text-[14.5px] text-[#1D1D1F] outline-none transition-all placeholder:text-[#A1A1A6] focus:border-[#1D1D1F] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[12.5px] font-medium text-[#6E6E73]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@company.com"
                      className="mt-1.5 w-full rounded-xl border border-black/[0.09] bg-[#FBFBFD] px-3.5 py-2.5 text-[14.5px] text-[#1D1D1F] outline-none transition-all placeholder:text-[#A1A1A6] focus:border-[#1D1D1F] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[12.5px] font-medium text-[#6E6E73]">
                    Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick overview of your app, timeline, and goals..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-black/[0.09] bg-[#FBFBFD] px-3.5 py-2.5 text-[14.5px] text-[#1D1D1F] outline-none transition-all placeholder:text-[#A1A1A6] focus:border-[#1D1D1F] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D1D1F] px-6 py-3 text-[14.5px] font-medium text-white transition-all hover:bg-[#333336] active:scale-[0.99] sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-black/[0.06] pt-8 text-[13px] text-[#86868B] sm:flex-row">
          <div>
            © {CURRENT_YEAR} {PROFILE.name}. Crafted with clarity.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#6E6E73] transition-colors hover:text-[#1D1D1F]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
