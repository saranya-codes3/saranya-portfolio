import { ArrowUpRight, CheckCircle2, Github, Linkedin, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmittedName(trimmedName);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="border-t border-[#12203B]/10 bg-gradient-to-b from-[#FAF8F4] to-[#EFEBF9] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Column: Direct Profiles */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#574986]">09. Contact</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12203B] text-balance sm:text-4xl">
              Let&apos;s connect on software, AI &amp; creative projects
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#42506B]">
              Open to software developer internships, AI/ML collaborations, and creative
              technology opportunities.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={PORTFOLIO_PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center justify-between rounded-xl border border-[#12203B]/10 bg-white px-5 py-3.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#12203B]/30"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-[#12203B]" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-[#12203B]">
                      LinkedIn
                    </span>
                    <span className="block text-xs text-[#42506B]">
                      saranya-mani-bala-dontu
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#574986]" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center justify-between rounded-xl border border-[#12203B]/10 bg-white px-5 py-3.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#12203B]/30"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-[#12203B]" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-[#12203B]">
                      GitHub
                    </span>
                    <span className="block text-xs text-[#42506B]">saranya-codes3</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#574986]" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-3 px-1 pt-2 text-sm text-[#42506B]">
                <MapPin className="h-4 w-4 text-[#574986]" aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#12203B]/10 bg-white p-7 sm:p-8">
              {submittedName ? (
                <div role="status" className="py-8">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFEBF9] text-[#12203B]">
                    <CheckCircle2 className="h-5 w-5 text-[#574986]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#12203B]">
                    Thank you, {submittedName}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#42506B]">
                    Your message has been recorded in this session. For a direct reply,
                    please also feel free to connect via LinkedIn.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedName(null)}
                      className="min-h-[44px] rounded-lg bg-[#12203B] px-4 py-2 text-sm font-medium text-[#FAF8F4] transition-colors duration-150 hover:bg-[#1D3158]"
                    >
                      Send Another Message
                    </button>
                    <a
                      href={PORTFOLIO_PROFILE.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#12203B]/20 px-4 py-2 text-sm font-medium text-[#12203B] transition-colors duration-150 hover:bg-[#EFEBF9]"
                    >
                      Message on LinkedIn
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#12203B]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#12203B]/20 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#12203B] placeholder:text-[#42506B]/60 transition-colors duration-150 focus:border-[#12203B] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#12203B]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#12203B]/20 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#12203B] placeholder:text-[#42506B]/60 transition-colors duration-150 focus:border-[#12203B] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#12203B]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about your internship role, project, or collaboration..."
                      className="mt-1.5 w-full rounded-lg border border-[#12203B]/20 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#12203B] placeholder:text-[#42506B]/60 transition-colors duration-150 focus:border-[#12203B] focus:bg-white"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#9B1C1C]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#12203B] px-5 py-2.5 text-sm font-medium text-[#FAF8F4] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1D3158]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
