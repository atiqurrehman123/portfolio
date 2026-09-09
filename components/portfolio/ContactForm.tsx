'use client';

import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from './data';
import { WhatsAppIcon, WhatsAppLink } from './WhatsAppButton';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FormValues {
  name: string;
  email: string;
  budget: string;
  message: string;
}

const EMPTY: FormValues = { name: '', email: '', budget: '', message: '' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (values: FormValues): Partial<Record<keyof FormValues, string>> => {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (!values.name.trim()) {
    errors.name = 'Please tell me your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'I need an email to reply to.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'That email address looks incomplete.';
  }
  if (!values.message.trim()) {
    errors.message = 'A sentence or two about the project is plenty.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Could you add a little more detail?';
  }
  return errors;
};

const fieldClass = (hasError: boolean) =>
  `w-full rounded-2xl border bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-colors placeholder:text-[var(--foreground)]/35 ${
    hasError
      ? 'border-red-500/70 focus:border-red-500'
      : 'border-[var(--border-subtle)] focus:border-[var(--accent-2)]'
  }`;

export const ContactForm: React.FC = () => {
  const { sections, contact, personalInfo } = PORTFOLIO_DATA;
  const section = sections.contact;

  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  const isConfigured = Boolean(contact.formspreeId);

  const update = (field: keyof FormValues, value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
    // Clear the error as soon as the visitor starts correcting it.
    setErrors(prev => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  // Fallback used when no Formspree ID is set: open the visitor's mail client
  // with everything they typed already filled in, so the lead isn't lost.
  const buildMailto = () => {
    const subject = `Project enquiry from ${values.name || 'your portfolio'}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.budget ? `Budget: ${values.budget}` : null,
      '',
      values.message,
    ]
      .filter(line => line !== null)
      .join('\n');
    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!isConfigured) {
      window.location.href = buildMailto();
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(
        `https://formspree.io/f/${contact.formspreeId}`,
        {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: (() => {
            const data = new FormData();
            data.append('name', values.name);
            data.append('email', values.email);
            data.append('budget', values.budget || 'Not specified');
            data.append('message', values.message);
            data.append(
              '_subject',
              `Portfolio enquiry from ${values.name}`
            );
            return data;
          })(),
        }
      );

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus('success');
      setValues(EMPTY);
    } catch {
      setStatus('error');
      setServerError(
        'Something went wrong sending that. You can email me directly instead.'
      );
    }
  };

  if (status === 'success') {
    return (
      <section id={section.id} className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-3xl border border-[var(--border-subtle)] px-8 py-16 text-center"
          >
            <CheckCircle2
              size={56}
              className="mx-auto mb-5 text-emerald-500"
            />
            <h2 className="text-2xl font-black text-[var(--foreground)] md:text-3xl">
              Message sent   thank you!
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--foreground)]/65">
              I&apos;ve got your details and will reply within 24 hours, usually
              much sooner. Talk soon.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-8 text-sm font-semibold text-[var(--accent-2)] underline-offset-4 transition-opacity hover:underline hover:opacity-80"
            >
              Send another message
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id={section.id} className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <span className="gradient-text mb-4 block font-mono text-lg font-bold">
            {section.number}.
          </span>
          <h2 className="text-4xl font-black text-[var(--foreground)] md:text-5xl">
            {section.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--foreground)]/65 md:text-base">
            {contact.description}
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl border border-[var(--border-subtle)] p-6 md:p-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/55"
              >
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                value={values.name}
                onChange={e => update('name', e.target.value)}
                placeholder="Jane Cooper"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={fieldClass(Boolean(errors.name))}
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  className="mt-1.5 text-xs font-medium text-red-500"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/55"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={values.email}
                onChange={e => update('email', e.target.value)}
                placeholder="jane@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'contact-email-error' : undefined
                }
                className={fieldClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="mt-1.5 text-xs font-medium text-red-500"
                >
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="contact-budget"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/55"
            >
              Rough budget{' '}
              <span className="normal-case tracking-normal opacity-60">
                (optional)
              </span>
            </label>
            <select
              id="contact-budget"
              value={values.budget}
              onChange={e => update('budget', e.target.value)}
              className={fieldClass(false)}
            >
              <option value="">Select a range…</option>
              {contact.budgetOptions.map(option => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5">
            <label
              htmlFor="contact-message"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/55"
            >
              What are you building?
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={values.message}
              onChange={e => update('message', e.target.value)}
              placeholder="A booking app for my clinic, similar to the one in your portfolio. We need online payments and SMS reminders…"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? 'contact-message-error' : undefined
              }
              className={`${fieldClass(Boolean(errors.message))} resize-y`}
            />
            {errors.message && (
              <p
                id="contact-message-error"
                className="mt-1.5 text-xs font-medium text-red-500"
              >
                {errors.message}
              </p>
            )}
          </div>

          {status === 'error' && serverError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
            >
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              <span>
                {serverError}{' '}
                <a
                  href={buildMailto()}
                  className="font-semibold underline underline-offset-4"
                >
                  Email {personalInfo.email}
                </a>
              </span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="btn-primary mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-bold text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 size={17} className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                <Send size={17} /> Send message
              </>
            )}
          </button>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/40">
              or reply instantly
            </span>
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>

          <WhatsAppLink
            message="Hi Atiq, I saw your portfolio and I would like to discuss a project."
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/10 px-7 py-3.5 text-sm font-bold text-[#128C7E] transition-all hover:bg-[#25D366] hover:text-white dark:text-[#25D366] dark:hover:text-white"
          >
            <WhatsAppIcon size={18} /> Chat on WhatsApp
          </WhatsAppLink>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-xs text-[var(--foreground)]/50">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} /> {contact.responseNote}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={13} /> Your details stay private
            </span>
          </div>
        </motion.form>
      </div>
    </section>
  );
};
