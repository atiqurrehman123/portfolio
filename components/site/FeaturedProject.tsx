import { CloudImage } from '@/components/site/CloudImage';
import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/components/portfolio/data';
import { summaryOf, type Project } from '@/lib/projects';
import { Accent, ProjectName } from './Accent';

/** Full-bleed dark band with the lead project. Also hosts the "Work" heading. */
export function FeaturedProject({ project }: { project: Project }) {
  const { sections } = PORTFOLIO_DATA;
  const caseStudyHref = project.slug ? `/work/${project.slug}` : undefined;
  const cover = project.images[0];

  return (
    <section
      id={sections.projects.id}
      aria-labelledby="work-title"
      className="bg-band py-20 text-band-ink md:py-36"
    >
      <div className="wrap">
        <h2 id="work-title" className="h-section" data-reveal>
          <Accent
            text={sections.projects.title}
            accent={sections.projects.accent}
            className="text-band-accent"
          />
        </h2>

        <div className="mt-10 flex flex-wrap justify-between md:mt-14 gap-4 border-b border-band-line pb-4 text-band-muted">
          <p className="label-mono">Featured · {project.category}</p>
          {project.dates && <p className="label-mono">{project.dates}</p>}
        </div>

        <div className="mt-8 grid gap-12 md:mt-12 lg:grid-cols-12 lg:gap-16">
          <article className="lg:col-span-8" data-reveal>
            {cover && (
              <a
                href={caseStudyHref ?? project.link}
                className="group block"
                aria-label={`${project.name}: ${caseStudyHref ? 'read the case study' : 'open the app'}`}
              >
                <div className="zoom relative aspect-video rounded-[14px] border border-band-line bg-[#1a1a19]">
                  <CloudImage
                    src={cover}
                    alt={`${project.name} screenshot`}
                    fill
                    sizes="(min-width: 1360px) 1000px, (min-width: 1024px) 73vw, 118vw"
                    className="object-cover object-top"
                  />
                </div>
              </a>
            )}

            <h3 className="mt-8 text-[clamp(40px,5vw,72px)] md:mt-10 font-medium leading-none tracking-[-0.045em]">
              <ProjectName name={project.name} className="text-band-accent" />
            </h3>
            <p className="mt-6 max-w-[640px] text-[18px] leading-[1.7] text-band-muted">
              {summaryOf(project)}
            </p>

            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-[17px] font-medium">
              {caseStudyHref && (
                <Link href={caseStudyHref} className="link-u">
                  Read the case study →
                </Link>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-u"
                >
                  Open the app ↗
                </a>
              )}
            </div>
          </article>

          {project.highlights && project.highlights.length > 0 && (
            <dl className="grid gap-8 self-start sm:grid-cols-3 md:gap-10 lg:col-span-4 lg:grid-cols-1">
              {project.highlights.slice(0, 3).map((h) => (
                <div key={h.title} className="border-t border-band-line pt-5" data-reveal>
                  <dt className="text-[19px] font-medium tracking-[-0.01em]">{h.title}</dt>
                  <dd className="mt-2 text-[16px] leading-relaxed text-band-muted">
                    {h.text}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}
