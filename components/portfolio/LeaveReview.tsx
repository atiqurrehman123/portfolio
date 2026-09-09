'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  PenLine,
  Send,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from './data';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface ReviewValues {
  name: string;
  email: string;
  company: string;
  review: string;
}

const EMPTY: ReviewValues = { name: '', email: '', company: '', review: '' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldClass = (hasError: boolean) =>
  `w-full rounded-2xl border bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-colors placeholder:text-[var(--foreground)]/35 ${
    hasError
      ? 'border-red-500/70 focus:border-red-500'
      : 'border-[var(--border-subtle)] focus:border-[var(--accent-2)]'
  }`;

export const LeaveReview: React.FC = () => {
  const { leaveReview, contact, personalInfo } = PORTFOLIO_DATA;

  const [isOpen, setIsOpen] = useState(false);
  const [values, setValues] = useState<ReviewValues>(EMPTY);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ReviewValues | 'rating', string>>
  >({});
  const [status, setStatus] = useState<Status>('idle');

  // Falls back to the contact form's endpoint when no dedicated one is set.
  const formId = leaveReview.formspreeId || contact.formspreeId;
  const isConfigured = Boolean(formId);

  const shownRating = hoverRating || rating;

  const update = (field: keyof ReviewValues, value: string) => {
    setValues(prev => ({ ...prev, [field]: value }));
    setErrors(prev => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const buildMailto = () => {
    const subject = `Review from ${values.name || 'a client'} (${rating}/5)`;
    const body = [
      `Rating: ${rating}/5`,
      `Name: ${values.name}`,
      values.company ? `Company: ${values.company}` : null,
      `Email: ${values.email}`,
      '',
      values.review,
    ]
      .filter(line => line !== null)
      .join('\n');
    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: typeof errors = {};
    if (rating === 0) nextErrors.rating = 'Please pick a star rating.';
    if (!values.name.trim()) nextErrors.name = 'Please add your name.';
    if (!values.email.trim()) {
      nextErrors.email = 'An email lets me verify the review is genuine.';
    } else if (!EMAIL_RE.test(values.email.trim())) {
      nextErrors.email = 'That email address looks incomplete.';
    }
    if (!values.review.trim()) {
      nextErrors.review = 'Please write a short review.';
    } else if (values.review.trim().length < 15) {
      nextErrors.review = 'A little more detail would help future clients.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!isConfigured) {
      window.location.href = buildMailto();
      return;
    }

    setStatus('submitting');
    try {
      const data = new FormData();
      data.append('_subject', `New review (${rating}/5) from ${values.name}`);
      data.append('type', 'REVIEW SUBMISSION');
      data.append('rating', `${rating}/5`);
      data.append('name', values.name);
      data.append('company', values.company || 'Not provided');
      data.append('email', values.email);
      data.append('review', values.review);

      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });

      if (!response.ok) throw new Error(`Status ${response.status}`);

      setStatus('success');
      setValues(EMPTY);
      setRating(0);
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="glass mx-auto max-w-2xl rounded-3xl border border-[var(--border-subtle)] px-8 py-12 text-center">
        <CheckCircle2 size={48} className="mx-auto mb-4 text-emerald-500" />
        <h3 className="text-xl font-black text-[var(--foreground)]">
          Thank you for the review!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--foreground)]/65">
          I&apos;ve received it and will add it to the site shortly. I really
          appreciate you taking the time.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {!isOpen ? (
        <div className="text-center">
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-1)] bg-[var(--accent-1)]/10 px-7 py-3.5 text-sm font-bold text-[var(--accent-1)] transition-colors hover:bg-[var(--accent-1)] hover:text-white"
          >
            <PenLine size={17} /> Leave a review
          </motion.button>
          <p className="mt-3 text-xs text-[var(--foreground)]/45">
            Worked with me before? It takes less than a minute.
          </p>
        </div>
      ) : (
        <AnimatePresence>
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            className="glass overflow-hidden rounded-3xl border border-[var(--border-subtle)] p-6 md:p-8"
          >
            <div className="mb-6 text-center">
              <h3 className="text-xl font-black text-[var(--foreground)]">
                {leaveReview.heading}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--foreground)]/60">
                {leaveReview.description}
              </p>
            </div>

            {/* Star picker */}
            <div className="mb-6 text-center">
              <div
                className="flex justify-center gap-1.5"
                role="radiogroup"
                aria-label="Star rating"
              >
                {[1, 2, 3, 4, 5].map(value => (
                  <motion.button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={rating === value}
                    aria-label={`${value} star${value === 1 ? '' : 's'}`}
                    onClick={() => {
                      setRating(value);
                      setErrors(prev => ({ ...prev, rating: undefined }));
                    }}
                    onMouseEnter={() => setHoverRating(value)}
                    onMouseLeave={() => setHoverRating(0)}
                    whileHover={{ scale: 1.18 }}
                    whileTap={{ scale: 0.9 }}
                    className="rounded-full p-1 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-2)]"
                  >
                    <Star
                      size={32}
                      className={
                        value <= shownRating
                          ? 'fill-amber-400 text-amber-400 transition-colors'
                          : 'text-[var(--foreground)]/25 transition-colors'
                      }
                    />
                  </motion.button>
                ))}
              </div>
              <div className="mt-2 h-5 text-xs font-semibold text-[var(--foreground)]/60">
                {shownRating > 0 && leaveReview.ratingLabels[shownRating - 1]}
              </div>
              {errors.rating && (
                <p className="mt-1 text-xs font-medium text-red-500">
                  {errors.rating}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="review-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/55"
                >
                  Your name
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={values.name}
                  onChange={e => update('name', e.target.value)}
                  placeholder="Jane Cooper"
                  className={fieldClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="review-company"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/55"
                >
                  Company{' '}
                  <span className="normal-case tracking-normal opacity-60">
                    (optional)
                  </span>
                </label>
                <input
                  id="review-company"
                  type="text"
                  value={values.company}
                  onChange={e => update('company', e.target.value)}
                  placeholder="Acme Inc."
                  className={fieldClass(false)}
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="review-email"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/55"
              >
                Email{' '}
                <span className="normal-case tracking-normal opacity-60">
                  (not published)
                </span>
              </label>
              <input
                id="review-email"
                type="email"
                value={values.email}
                onChange={e => update('email', e.target.value)}
                placeholder="jane@company.com"
                className={fieldClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="review-body"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground)]/55"
              >
                Your review
              </label>
              <textarea
                id="review-body"
                rows={4}
                value={values.review}
                onChange={e => update('review', e.target.value)}
                placeholder="What did we build together, and how did it go?"
                className={`${fieldClass(Boolean(errors.review))} resize-y`}
              />
              {errors.review && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                  {errors.review}
                </p>
              )}
            </div>

            {status === 'error' && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
              >
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                <span>
                  That didn&apos;t send.{' '}
                  <a
                    href={buildMailto()}
                    className="font-semibold underline underline-offset-4"
                  >
                    Email it to me instead
                  </a>
                  .
                </span>
              </div>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row-reverse">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary inline-flex flex-1 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={17} className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send size={17} /> Submit review
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-[var(--border-subtle)] px-7 py-3.5 text-sm font-semibold text-[var(--foreground)]/60 transition-colors hover:text-[var(--foreground)]"
              >
                Cancel
              </button>
            </div>

            <p className="mt-4 text-center text-xs text-[var(--foreground)]/45">
              Reviews are checked before being published on this page.
            </p>
          </motion.form>
        </AnimatePresence>
      )}
    </div>
  );
};
