'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, ExternalLink, Quote, Star } from 'lucide-react';
import { PORTFOLIO_DATA } from './data';

type Testimonial = (typeof PORTFOLIO_DATA.testimonials)[number] & {
  avatar?: string;
};

const getInitials = (name: string) =>
  name
    .split(' ')
    .map(part => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({
  testimonial,
}) => (
  <motion.figure
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.45 }}
    whileHover={{ y: -6 }}
    className="glass relative flex h-full flex-col rounded-3xl border border-[var(--border-subtle)] p-7"
  >
    <Quote
      size={40}
      className="absolute right-6 top-6 text-[var(--accent-1)]/15"
      aria-hidden="true"
    />

    <div
      className="mb-4 flex gap-0.5"
      aria-label={`Rated ${testimonial.rating} out of 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={15}
          className={
            i < testimonial.rating
              ? 'fill-amber-400 text-amber-400'
              : 'text-[var(--foreground)]/20'
          }
          aria-hidden="true"
        />
      ))}
    </div>

    <blockquote className="relative mb-4 flex-1 text-sm leading-relaxed text-[var(--foreground)]/75">
      &ldquo;{testimonial.quote}&rdquo;
    </blockquote>

    {testimonial.badges && testimonial.badges.length > 0 && (
      <div className="mb-5 flex flex-wrap gap-1.5">
        {testimonial.badges.map(badge => (
          <span
            key={badge}
            className="rounded-md bg-[var(--accent-1)]/10 px-2 py-1 text-[10px] font-semibold text-[var(--accent-1)]"
          >
            {badge}
          </span>
        ))}
      </div>
    )}

    <figcaption className="flex items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
      {testimonial.avatar ? (
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="h-11 w-11 rounded-full object-cover"
        />
      ) : (
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
          style={{ background: 'var(--brand-gradient)' }}
          aria-hidden="true"
        >
          {getInitials(testimonial.name)}
        </div>
      )}
      <div className="min-w-0">
        <div className="truncate text-sm font-bold text-[var(--foreground)]">
          {testimonial.name}
        </div>
        <div className="flex items-center gap-1.5 truncate text-xs text-[var(--foreground)]/55">
          {testimonial.role}
          {testimonial.source && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                <BadgeCheck size={12} /> {testimonial.source}
              </span>
            </>
          )}
        </div>
      </div>
      {testimonial.project && (
        <span className="ml-auto hidden shrink-0 rounded-full bg-[var(--accent-2)]/10 px-2.5 py-1 text-[10px] font-semibold text-[var(--accent-2)] sm:inline">
          {testimonial.project}
        </span>
      )}
    </figcaption>
  </motion.figure>
);

export const Testimonials: React.FC = () => {
  const { sections } = PORTFOLIO_DATA;
  const section = sections.testimonials;
  const testimonials: readonly Testimonial[] = PORTFOLIO_DATA.testimonials;

  // Nothing to show until real quotes exist   never render an empty shell.
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section id={section.id} className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="gradient-text mb-4 block font-mono text-lg font-bold">
            {section.number}.
          </span>
          <h2 className="text-4xl font-black text-[var(--foreground)] md:text-5xl">
            {section.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(testimonial => (
            <TestimonialCard
              key={`${testimonial.source}-${testimonial.project}-${testimonial.name}`}
              testimonial={testimonial}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <span className="text-sm text-[var(--foreground)]/45">
            Verify these reviews on{' '}
            <a
              href={PORTFOLIO_DATA.personalInfo.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--foreground)]/70 underline-offset-4 transition-colors hover:text-[var(--accent-2)] hover:underline"
            >
              Upwork
            </a>{' '}
            or{' '}
            <a
              href={PORTFOLIO_DATA.personalInfo.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[var(--foreground)]/70 underline-offset-4 transition-colors hover:text-[var(--accent-2)] hover:underline"
            >
              Fiverr <ExternalLink size={13} />
            </a>
          </span>
        </motion.div>
      </div>
    </section>
  );
};
