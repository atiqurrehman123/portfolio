import Image from 'next/image';
import { PORTFOLIO_DATA } from '@/components/portfolio/data';
import { Accent } from './Accent';

export function About() {
  const { sections, personalInfo, skillGroups } = PORTFOLIO_DATA;
  const about = sections.about;

  return (
    <section
      id={about.id}
      aria-labelledby="about-title"
      className="border-t border-line py-20 md:py-40"
    >
      <div className="wrap grid gap-12 md:grid-cols-12 md:gap-12 lg:gap-20">
        <figure className="max-w-[420px] md:col-span-5 md:max-w-none" data-reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] border border-line bg-surface">
            <Image
              src={personalInfo.avatarUrl}
              alt={`Portrait of ${personalInfo.name}`}
              fill
              sizes="(min-width: 768px) 40vw, 420px"
              className="object-cover"
            />
          </div>
          <figcaption className="label-mono mt-4 text-muted">
            {about.photoCaption}
          </figcaption>
        </figure>

        <div className="md:col-span-7">
          <p className="label-mono text-muted">{about.label}</p>
          <h2
            id="about-title"
            className="mt-6 text-[clamp(34px,3.8vw,52px)] font-medium leading-[1.08] tracking-[-0.04em] text-ink"
            data-reveal
          >
            <Accent text={about.intro} accent={about.accent} />
          </h2>

          <div className="mt-10 max-w-[620px] space-y-6 text-[18px] leading-[1.75] text-text-2">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="mt-12 grid gap-x-10 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.name}>
                <dt className="label-mono text-muted">{g.name}</dt>
                <dd className="mt-3 text-[16px] leading-relaxed text-ink">
                  {g.items.join(', ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
