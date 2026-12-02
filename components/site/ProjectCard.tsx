import { CloudImage } from '@/components/site/CloudImage';
import Link from 'next/link';
import { stackOf, summaryOf, type Project } from '@/lib/projects';

export function ProjectCard({
  project,
  className = '',
}: {
  project: Project;
  className?: string;
}) {
  const caseStudyHref = project.slug ? `/work/${project.slug}` : undefined;
  const href = caseStudyHref ?? project.link;
  const cover = project.images[0];

  return (
    <article className={className} data-reveal>
      {cover && href && (
        <a
          href={href}
          className="group block"
          aria-label={`${project.name}: ${caseStudyHref ? 'read the case study' : 'open the live demo'}`}
          {...(caseStudyHref ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        >
          <div className="zoom relative aspect-[4/3] rounded-[14px] border border-line bg-surface">
            <CloudImage
              src={cover}
              alt={`${project.name} screenshot`}
              fill
              sizes="(min-width: 1360px) 1000px, (min-width: 768px) 75vw, 160vw"
              className="object-cover object-top"
            />
          </div>
        </a>
      )}

      <p className="label-mono mt-7 text-muted">{project.category}</p>
      <h3 className="mt-3 text-[30px] font-medium leading-tight tracking-[-0.035em] text-ink">
        {project.name}
      </h3>
      <p className="mt-3 line-clamp-2 max-w-[560px] text-text-2">
        {summaryOf(project)}
      </p>
      <p className="mt-3 text-[15px] text-muted">{stackOf(project)}</p>

      <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-[16px] font-medium">
        {caseStudyHref && (
          <Link href={caseStudyHref} className="link-u text-ink">
            Case study →
          </Link>
        )}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="link-u text-ink"
          >
            Live demo ↗
          </a>
        )}
      </div>
    </article>
  );
}
