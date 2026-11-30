import { PORTFOLIO_DATA } from '@/components/portfolio/data';

export interface Highlight {
  readonly title: string;
  readonly text: string;
}

export interface OutcomeStat {
  readonly value: string;
  readonly label: string;
}

/**
 * Shape of a project in data.ts. Everything below `videos` is optional and
 * only used by the case-study page (/work/[slug]); a section is rendered only
 * when its field is filled in.
 */
export interface Project {
  readonly name: string;
  readonly category: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly link?: string;
  readonly images: readonly string[];
  readonly videos?: readonly string[];

  /** URL slug for /work/[slug]. Optional: made from the name if missing. */
  readonly slug?: string;
  /** Short version of the description for cards. Falls back to description. */
  readonly summary?: string;
  readonly company?: string;
  readonly role?: string;
  readonly dates?: string;
  readonly problem?: string;
  readonly highlights?: readonly Highlight[];
  readonly challenge?: string;
  readonly beyond?: string;
  readonly outcome?: readonly OutcomeStat[];
  readonly lessons?: string;
}

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/\.[a-z]{2,}$/, '') // "echo9.ai" -> "echo9"
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

type WithSlug = Project & { readonly slug: string };

/** Every project, each with a slug (from data.ts, or made from its name). */
export const projects: readonly WithSlug[] = (
  PORTFOLIO_DATA.projects as readonly Project[]
).map((p) => ({ ...p, slug: p.slug ?? slugify(p.name) }));

/** Every project has a detail page at /work/[slug]. */
export const caseStudies = projects;

export const getCaseStudy = (slug: string) =>
  caseStudies.find((p) => p.slug === slug);

export const summaryOf = (p: Project) => p.summary ?? p.description;

export const stackOf = (p: Project, n = 4) => p.tags.slice(0, n).join(' · ');
