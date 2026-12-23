import {
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_DETAILS = {
  name: 'Adarsh Rajbhar',
  phoneDisplay: '+91 8948143705',
  phoneHref: 'tel:+918948143705',
  whatsappHref: 'https://wa.me/918948143705',
  instagramUsername: '@code_with_ar1',
  instagramHref: 'https://www.instagram.com/code_with_ar1/',
};

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.45L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.5 8.8c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c-.1.1-.1.3 0 .5.5.9 1.3 1.7 2.2 2.2.2.1.4.1.5 0l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.8-.6.3-1.4.4-2.4.1-1.4-.4-2.8-1.4-4-2.6-1.2-1.2-2.2-2.6-2.6-4-.3-1-.2-1.8.1-2.4Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [channelNotice, setChannelNotice] = useState<string | null>(null);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  const handlePlaceholderClick = (channelName: string) => {
    setChannelNotice(
      `${channelName} link is currently a placeholder — update with your live ${channelName} details before publishing.`,
    );
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-purple-950/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Work"
            highlight="Together"
            description="Have an Android app idea, website project, or backend integration requirement? Reach out directly via WhatsApp, phone, Instagram, or the form below."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Channels */}
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-3xl glass-card-gold p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Direct Contact Details
                </h3>
                <p className="mt-2.5 text-sm text-slate-300/85 leading-relaxed">
                  Connect with <span className="text-amber-200 font-medium">{CONTACT_DETAILS.name}</span>{' '}
                  directly on WhatsApp, phone, or Instagram to discuss your project.
                </p>

                {/* Highlighted Phone Display */}
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="mt-6 flex items-center justify-between rounded-2xl border border-amber-400/40 bg-gradient-to-r from-[#1a132c] to-[#0f0b1a] px-5 py-4 transition-all hover:border-amber-300 hover:shadow-[0_0_24px_rgba(212,175,55,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-amber-300/85">
                        Phone Number
                      </p>
                      <p className="font-display text-base sm:text-lg font-bold text-white">
                        {CONTACT_DETAILS.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-mono text-amber-200">
                    Call
                  </span>
                </a>

                <div className="mt-4 flex flex-col gap-3.5">
                  {/* WhatsApp Direct Chat Button */}
                  <a
                    href={CONTACT_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat with Adarsh Rajbhar on WhatsApp at ${CONTACT_DETAILS.phoneDisplay}`}
                    className="group flex items-center justify-between rounded-2xl border border-emerald-400/35 bg-[#11191a]/80 px-5 py-4 text-left transition-all hover:border-emerald-300/70 hover:bg-emerald-950/35 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 transition-transform group-hover:scale-105">
                        <WhatsAppIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          Chat on WhatsApp
                        </p>
                        <p className="text-xs text-emerald-200/85 font-mono">
                          {CONTACT_DETAILS.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-emerald-300/80 group-hover:text-emerald-200 transition-colors" />
                  </a>

                  {/* Instagram Profile Button */}
                  <a
                    href={CONTACT_DETAILS.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Adarsh Rajbhar's Instagram profile ${CONTACT_DETAILS.instagramUsername}`}
                    className="group flex items-center justify-between rounded-2xl border border-purple-400/35 bg-[#150e24]/90 px-5 py-4 text-left transition-all hover:border-amber-400/60 hover:bg-purple-950/60 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/25 via-pink-500/20 to-amber-400/25 border border-purple-400/40 text-amber-200 transition-transform group-hover:scale-105">
                        <InstagramIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          Instagram
                        </p>
                        <p className="text-xs text-purple-200/90 font-mono">
                          {CONTACT_DETAILS.instagramUsername}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-amber-300 transition-colors" />
                  </a>

                  {/* Email Placeholder */}
                  <button
                    type="button"
                    onClick={() => handlePlaceholderClick('Email')}
                    className="group flex items-center justify-between rounded-2xl border border-purple-500/25 bg-[#120e21]/90 px-5 py-3.5 text-left transition-all hover:border-amber-400/45 hover:bg-purple-950/50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          Email Contact
                        </p>
                        <p className="text-xs text-slate-400 font-mono">
                          Email address placeholder
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-amber-300 transition-colors" />
                  </button>
                </div>

                {channelNotice ? (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-3 text-xs text-amber-200 leading-relaxed"
                  >
                    {channelNotice}
                  </div>
                ) : null}
              </div>

              <div className="mt-8 border-t border-white/10 pt-5 text-xs font-mono text-slate-400">
                Typical response time: Within 24 hours
              </div>
            </div>
          </Reveal>

          {/* Right: Contact Form */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl glass-card p-7 sm:p-9"
            >
              <h3 className="font-display text-2xl font-bold text-white">
                Send a Message
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Fill out the form below to start a conversation about your Android app or web
                project.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full rounded-xl border border-purple-500/30 bg-[#090711] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-colors"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full rounded-xl border border-purple-500/30 bg-[#090711] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-colors"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-200 mb-2"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell me about your Android app or website idea, timeline, or requirements..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="w-full rounded-xl border border-purple-500/30 bg-[#090711] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30 transition-colors resize-y"
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3d97d] to-[#c49b28] px-8 py-3.5 text-sm font-semibold text-[#08060d] shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(212,175,55,0.5)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {submitted ? (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                    <div>
                      <p className="font-semibold">Message validated!</p>
                      <p className="mt-0.5 text-xs text-emerald-200/80">
                        Your inquiry passed form validation. You can also reach Adarsh directly on
                        WhatsApp ({CONTACT_DETAILS.phoneDisplay}) or Instagram (
                        {CONTACT_DETAILS.instagramUsername}).
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
