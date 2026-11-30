import { PORTFOLIO_DATA } from '@/components/portfolio/data';
import { Accent } from './Accent';

export function Hero() {
  const { personalInfo, hero, experience } = PORTFOLIO_DATA;
  const [years, clients, jobSuccess] = personalInfo.stats;
  const current = experience[0];

  const facts = [
    { label: 'Currently', value: `${current.role}, ${current.company}` },
    {
      label: 'Freelance',
      value: `${jobSuccess.value} ${jobSuccess.label} · ${clients.value} ${clients.label.toLowerCase()}`,
    },
    { label: 'Focus', value: personalInfo.focus },
    { label: 'Stack', value: personalInfo.stackSummary },
  ];

  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="wrap">
        <p className="label-mono text-muted">
          {personalInfo.title} · {years.value} years
        </p>

        <h1 id="hero-title" className="display mt-5 max-w-[18ch] text-ink md:mt-6">
          <Accent text={hero.headline} accent={hero.headlineAccent} />
        </h1>

        {/* Intro on the left, quick facts on the right (stacked on phones). */}
        <div className="mt-10 grid items-start gap-12 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="max-w-[560px] text-[18px] leading-[1.7] text-text-2 md:text-[19px]">
              {hero.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-[17px] font-medium">
              <a href={hero.exploreProjectsButton.href} className="link-u text-ink">
                {hero.exploreProjectsButton.text} ↓
              </a>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener"
                className="link-u text-ink"
              >
                Résumé (PDF)
              </a>
            </div>
          </div>

          <dl className="grid grid-cols-1 gap-x-10 gap-y-7 border-t border-line pt-7 sm:grid-cols-2 lg:col-span-6">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="label-mono text-muted">{f.label}</dt>
                <dd className="mt-2.5 text-[17px] leading-snug text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
