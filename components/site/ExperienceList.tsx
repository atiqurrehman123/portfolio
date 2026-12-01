import { PORTFOLIO_DATA } from '@/components/portfolio/data';
import { Accent } from './Accent';

const dash = (period: string) => period.replace(' - ', ' – ');

export function ExperienceList() {
  const { sections, experience, personalInfo } = PORTFOLIO_DATA;
  const section = sections.experience;

  return (
    <section
      id={section.id}
      aria-labelledby="experience-title"
      className="py-20 md:py-40"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <h2 id="experience-title" className="h-section text-ink">
            <Accent text={section.title} accent={section.accent} />
          </h2>
          <a
            href={personalInfo.resumeUrl}
            download="Atiq_Ur_Rehman_CV_MERN.pdf"
            className="link-u text-[17px] font-medium text-ink"
          >
            Download résumé ↓
          </a>
        </div>

        <ol className="mt-10 border-t border-line md:mt-14">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className="grid gap-x-8 gap-y-1.5 border-b border-line py-6 md:grid-cols-[170px_1fr] md:py-7 lg:grid-cols-[170px_1fr_1fr_1.7fr]"
              data-reveal
            >
              <p className="label-mono pt-1 text-muted md:row-span-3 lg:row-span-1">{dash(job.period)}</p>
              <p className="font-semibold text-ink">{job.company}</p>
              <p className="text-text-2">{job.role}</p>
              <p className="mt-1 text-muted lg:mt-0">{job.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
