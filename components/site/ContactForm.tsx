'use client';

import { useState } from 'react';
import { PORTFOLIO_DATA } from '@/components/portfolio/data';
import { BudgetSelect } from './BudgetSelect';

type Status = 'idle' | 'submitting' | 'success' | 'error';
type Field = 'name' | 'email' | 'budget' | 'message';
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = { name: '', email: '', budget: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Please tell me your name.';
  if (!v.email.trim()) e.email = 'I need an email to reply to.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address looks incomplete.';
  if (v.message.trim().length < 10) e.message = 'A sentence or two about the project is plenty.';
  return e;
}

const input =
  'w-full border-0 border-b border-line bg-transparent py-3 text-[17px] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus:shadow-[0_1px_0_0_var(--accent)] focus-visible:outline-none';

export function ContactForm() {
  const { contact, personalInfo } = PORTFOLIO_DATA;
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const configured = Boolean(contact.formspreeId);

  const update = (field: Field, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  // No Formspree ID yet: open the visitor's mail app with everything filled in.
  const mailto = () => {
    const subject = `Project enquiry from ${values.name || 'your portfolio'}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.budget ? `Budget: ${values.budget}` : null,
      '',
      values.message,
    ]
      .filter((l) => l !== null)
      .join('\n');
    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length) return;

    if (!configured) {
      window.location.href = mailto();
      return;
    }

    setStatus('submitting');
    try {
      const data = new FormData();
      data.append('name', values.name);
      data.append('email', values.email);
      data.append('budget', values.budget || 'Not specified');
      data.append('message', values.message);
      data.append('_subject', `Portfolio enquiry from ${values.name}`);
      const res = await fetch(`https://formspree.io/f/${contact.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" className="border-t border-line pt-8">
        <p className="text-[26px] font-medium tracking-[-0.03em] text-ink">
          Thanks, your message is on its way.
        </p>
        <p className="mt-3 text-text-2">{contact.responseNote}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="link-u mt-6 font-medium text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldError = (f: Field) =>
    errors[f] && (
      <p id={`${f}-error`} className="mt-2 text-[15px] text-[#c2261b] dark:text-[#ff8a80]">
        {errors[f]}
      </p>
    );

  const aria = (f: Field) => ({
    'aria-invalid': Boolean(errors[f]),
    'aria-describedby': errors[f] ? `${f}-error` : undefined,
  });

  return (
    <form id="contact-form" onSubmit={onSubmit} noValidate className="grid gap-10 sm:grid-cols-2">
      <div>
        <label htmlFor="cf-name" className="label-mono text-muted">Name</label>
        <input id="cf-name" name="name" autoComplete="name" value={values.name}
          onChange={(e) => update('name', e.target.value)} className={input} {...aria('name')} />
        {fieldError('name')}
      </div>
      <div>
        <label htmlFor="cf-email" className="label-mono text-muted">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" value={values.email}
          onChange={(e) => update('email', e.target.value)} className={input} {...aria('email')} />
        {fieldError('email')}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-budget" className="label-mono text-muted">Budget</label>
        <BudgetSelect
          id="cf-budget"
          label="Budget"
          placeholder="Select a range (optional)"
          options={contact.budgetOptions}
          value={values.budget}
          onChange={(v) => update('budget', v)}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="label-mono text-muted">What are you building?</label>
        <textarea id="cf-message" name="message" rows={4} value={values.message}
          onChange={(e) => update('message', e.target.value)}
          className={`${input} resize-y`} {...aria('message')} />
        {fieldError('message')}
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="rounded-full bg-ink px-8 py-3.5 text-[16px] font-medium text-bg transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending…' : 'Send message'}
        </button>
        <p className="text-[15px] text-muted">
          {configured ? contact.responseNote : 'Opens your email app with your message filled in.'}
        </p>
      </div>

      {status === 'error' && (
        <p role="alert" className="text-[15px] text-[#c2261b] sm:col-span-2 dark:text-[#ff8a80]">
          That didn&apos;t send. Please email me at{' '}
          <a href={`mailto:${personalInfo.email}`} className="link-u">{personalInfo.email}</a>.
        </p>
      )}
    </form>
  );
}
