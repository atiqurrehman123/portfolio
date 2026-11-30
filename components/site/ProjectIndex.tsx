import Link from 'next/link';
import { stackOf, type Project } from '@/lib/projects';
import { SectionLabel } from './SectionLabel';

/** Compact list of the remaining projects. Each row opens its detail page. */
export function ProjectIndex({
  projects,
}: {
  projects: readonly (Project & { slug: string })[];
}) {
  if (projects.length === 0) return null;

  return (
    <div className="mt-20 md:mt-40">
      <SectionLabel as="h3" right={`${projects.length} more projects`}>
        Index
      </SectionLabel>
      <ul>
        {projects.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/work/${p.slug}`}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 md:grid-cols-[1.6fr_1fr_1.6fr_auto]"
            >
              <span className="text-[22px] font-medium tracking-[-0.025em] text-ink transition-colors group-hover:text-accent">
                {p.name}
              </span>
              <span className="col-start-1 row-start-2 text-[15px] text-muted md:col-start-auto md:row-start-auto">
                {p.category}
              </span>
              <span className="hidden text-[15px] text-muted md:block">
                {stackOf(p, 3)}
              </span>
              <span
                aria-hidden="true"
                className="col-start-2 row-start-1 text-ink transition-transform group-hover:translate-x-1 md:col-start-auto md:row-start-auto"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
