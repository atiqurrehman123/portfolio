import { PORTFOLIO_DATA } from '@/components/portfolio/data';

/** Full-bleed dark band. Quotes are verbatim from data.ts. */
export function Reviews() {
  const { sections, testimonials, personalInfo } = PORTFOLIO_DATA;
  const [lead, ...rest] = testimonials;
  if (!lead) return null;

  const jobSuccess = personalInfo.stats.find((s) => /job success/i.test(s.label));
  const cite = (t: (typeof testimonials)[number]) =>
    [t.name, t.source, t.project].filter(Boolean).join(' · ');

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="bg-band py-16 text-band-ink md:py-28"
    >
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-4 border-b border-band-line pb-4 text-band-muted">
          <h2 id="reviews-title" className="label-mono">
            {sections.testimonials.title}
          </h2>
          <p className="label-mono">
            <span aria-label={`Rated ${lead.rating} out of 5`}>★★★★★</span>
            {jobSuccess && ` · ${jobSuccess.value} ${jobSuccess.label}`}
          </p>
        </div>

        <div className="mt-10 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-7" data-reveal>
            <blockquote className="font-serif text-[clamp(30px,3.4vw,50px)] leading-[1.1] tracking-[-0.02em]">
              &ldquo;{lead.quote}&rdquo;
            </blockquote>
            <figcaption className="label-mono mt-8 text-band-muted">
              {cite(lead)}
            </figcaption>
          </figure>

          {rest.length > 0 && (
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 lg:gap-7">
              {rest.slice(0, 3).map((t) => (
                <figure key={t.quote} className="border-t border-band-line pt-5" data-reveal>
                  <blockquote className="text-[17px] leading-[1.65]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-[15px] text-band-muted">
                    {cite(t)}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>

        <p className="mt-12 text-[15px] text-band-muted">
          More reviews on{' '}
          <a href={personalInfo.upwork} target="_blank" rel="noopener noreferrer" className="link-u inline-block py-2 text-band-ink">
            Upwork ↗
          </a>{' '}
          and{' '}
          <a href={personalInfo.fiverr} target="_blank" rel="noopener noreferrer" className="link-u inline-block py-2 text-band-ink">
            Fiverr ↗
          </a>
        </p>
      </div>
    </section>
  );
}
