import { ArrowUpRight, Check, Copy, Mail, RotateCcw } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { KROWTECH_EMAIL, SOCIAL_LINKS } from '../data/krowtechData';
import { BrandMark } from './BrandMark';

const SERVICE_OPTIONS = [
  'Web Development',
  'UI/UX Design',
  'Digital Solutions',
] as const;

export type ServiceChoice = (typeof SERVICE_OPTIONS)[number];

interface ContactAndFooterProps {
  preferredService: ServiceChoice;
  prefillNote: string;
  onOpenLogoEditor: () => void;
}

interface SubmittedDraft {
  name: string;
  email: string;
  service: ServiceChoice;
  message: string;
}

export function ContactAndFooter({
  preferredService,
  prefillNote,
  onOpenLogoEditor,
}: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<ServiceChoice>(preferredService);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedDraft | null>(null);

  useEffect(() => {
    setService(preferredService);
  }, [preferredService]);

  useEffect(() => {
    if (prefillNote) {
      setMessage(prefillNote);
      setSubmitted(null);
    }
  }, [prefillNote]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(KROWTECH_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please share a short summary of your project (at least 10 characters).');
      return;
    }

    setError('');
    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      service,
      message: trimmedMessage,
    });
  };

  const buildMailtoHref = (draft: SubmittedDraft) => {
    const subject = encodeURIComponent(`${draft.service} inquiry from ${draft.name}`);
    const body = encodeURIComponent(
      `Name: ${draft.name}\nEmail: ${draft.email}\nService: ${draft.service}\n\nProject Brief:\n${draft.message}`,
    );
    return `mailto:${KROWTECH_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async (draft: SubmittedDraft) => {
    const text = `To: ${KROWTECH_EMAIL}\nName: ${draft.name}\nEmail: ${draft.email}\nService: ${draft.service}\n\n${draft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setMessage('');
    setError('');
  };

  return (
    <>
      <section id="contact" className="relative py-20 sm:py-28">
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="text-[13px] font-medium text-[#8b92a0]">Contact</p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#f2f3f5]">
                Let&apos;s make it real.
              </h2>
              <p className="mt-4 max-w-[40ch] text-[15px] leading-[1.65] text-[#a1a7b3]">
                Have a website, interface, or web application in mind? Share the essentials and we&apos;ll help shape the right approach.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0f1012] px-4 py-2 text-[14px] font-medium text-[#f2f3f5] transition-colors duration-150 hover:border-white/[0.18] hover:bg-[#16171a]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#707ce0]" aria-hidden="true" />
                      <span>Copied {KROWTECH_EMAIL}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#8b92a0]" aria-hidden="true" />
                      <span className="font-mono text-[13px]">{KROWTECH_EMAIL}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${KROWTECH_EMAIL}?subject=New%20project%20with%20KrowTech`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-[14px] text-[#a1a7b3] transition-colors hover:text-[#f2f3f5]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open email app</span>
                </a>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <p className="text-[12px] font-medium text-[#7c8391]">Find us online</p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {SOCIAL_LINKS.filter((item) => item.label !== 'Email').map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[14px] text-[#a1a7b3] transition-colors hover:text-[#f2f3f5]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#7c8391]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/[0.09] bg-[#0f1012] p-6 sm:p-8">
              {submitted ? (
                <div className="animate-fade-in space-y-6">
                  <div>
                    <p className="text-[13px] font-medium text-[#707ce0]">Brief ready to send</p>
                    <h3 className="mt-1.5 font-display text-[22px] font-semibold tracking-[-0.02em] text-[#f2f3f5]">
                      Thanks, {submitted.name}.
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#a1a7b3]">
                      Your project brief has been formatted cleanly. Launch it in your email app or copy it to paste into Instagram or email.
                    </p>
                  </div>

                  <dl className="divide-y divide-white/[0.07] border-y border-white/[0.07] text-[14px]">
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#7c8391]">Service</dt>
                      <dd className="text-[#f2f3f5]">{submitted.service}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-3">
                      <dt className="text-[#7c8391]">Reply email</dt>
                      <dd className="font-mono text-[13px] text-[#d1d5db]">{submitted.email}</dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-[#7c8391]">Project brief</dt>
                      <dd className="mt-1.5 whitespace-pre-line text-[#d1d5db]">{submitted.message}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref(submitted)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#5e6ad2] px-5 py-2.5 text-[14px] font-medium text-[#f2f3f5] transition-colors hover:bg-[#707ce0]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open draft in email app</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyBrief(submitted)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-white/[0.1] bg-[#16171a] px-4 py-2.5 text-[14px] font-medium text-[#f2f3f5] transition-colors hover:bg-[#1d1f24]"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-4 w-4 text-[#707ce0]" aria-hidden="true" />
                          <span>Brief copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#8b92a0]" aria-hidden="true" />
                          <span>Copy brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-3 py-2 text-[13px] text-[#8b92a0] transition-colors hover:text-[#f2f3f5]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit or start over</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="mb-2 block text-[13px] font-medium text-[#d1d5db]"
                      >
                        Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#08090a] px-3.5 text-[14px] text-[#f2f3f5] placeholder:text-[#666d7a] transition-colors focus:border-[#5e6ad2] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="mb-2 block text-[13px] font-medium text-[#d1d5db]"
                      >
                        Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#08090a] px-3.5 text-[14px] text-[#f2f3f5] placeholder:text-[#666d7a] transition-colors focus:border-[#5e6ad2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="mb-2 block text-[13px] font-medium text-[#d1d5db]">
                      Focus area
                    </span>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {SERVICE_OPTIONS.map((option) => {
                        const active = service === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setService(option)}
                            aria-pressed={active}
                            className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg border px-3 py-2 text-[13px] font-medium transition-colors duration-150 ${
                              active
                                ? 'border-[#5e6ad2] bg-[#5e6ad2]/15 text-[#f2f3f5]'
                                : 'border-white/[0.08] bg-[#08090a] text-[#a1a7b3] hover:border-white/[0.16] hover:text-[#f2f3f5]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="mb-2 block text-[13px] font-medium text-[#d1d5db]"
                    >
                      Project details
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you are building, your timeline, and any goals we should know about."
                      className="w-full resize-y rounded-lg border border-white/[0.1] bg-[#08090a] px-3.5 py-3 text-[14px] leading-[1.6] text-[#f2f3f5] placeholder:text-[#666d7a] transition-colors focus:border-[#5e6ad2] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-400/25 bg-red-500/10 px-3.5 py-2.5 text-[13px] text-red-200"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-[12px] text-[#7c8391]">
                      Formats a ready-to-send email brief in your browser.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#5e6ad2] px-5 py-2.5 text-[14px] font-medium text-[#f2f3f5] transition-colors duration-150 hover:bg-[#707ce0]"
                    >
                      <span>Prepare project brief</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#060708]">
        <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
            <div className="col-span-2 md:col-span-6">
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-[-0.02em] text-[#f2f3f5]"
              >
                <BrandMark className="h-6 w-6 shrink-0" />
                <span>KrowTech.id</span>
              </a>
              <p className="mt-3 max-w-xs text-[14px] leading-[1.6] text-[#8b92a0]">
                Web development, UI/UX design, and custom digital solutions.
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-col gap-2.5 md:col-span-3">
              <h4 className="mb-1 text-[12px] font-medium text-[#7c8391]">Navigate</h4>
              <a href="#work" className="text-[14px] text-[#a1a7b3] transition-colors hover:text-[#f2f3f5]">Work</a>
              <a href="#services" className="text-[14px] text-[#a1a7b3] transition-colors hover:text-[#f2f3f5]">Services</a>
              <a href="#studio" className="text-[14px] text-[#a1a7b3] transition-colors hover:text-[#f2f3f5]">Studio</a>
              <a href="#team" className="text-[14px] text-[#a1a7b3] transition-colors hover:text-[#f2f3f5]">Team</a>
              <a href="#contact" className="text-[14px] text-[#a1a7b3] transition-colors hover:text-[#f2f3f5]">Contact</a>
            </nav>

            <nav aria-label="Social links" className="flex flex-col gap-2.5 md:col-span-3">
              <h4 className="mb-1 text-[12px] font-medium text-[#7c8391]">Social</h4>
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-[14px] text-[#a1a7b3] transition-colors hover:text-[#f2f3f5]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-6 text-[13px] text-[#7c8391]">
            <p>© 2026 KrowTech. All rights reserved.</p>
            <button
              type="button"
              onClick={onOpenLogoEditor}
              className="cursor-pointer transition-colors hover:text-[#d1d5db]"
            >
              Customize logo
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
