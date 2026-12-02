import { CloudImage } from '@/components/site/CloudImage';
import Link from 'next/link';
import { cldImage, isMp4 } from '@/lib/cloudinary';
import { caseStudies, summaryOf, type Project } from '@/lib/projects';
import { ProjectName } from '../Accent';

const ROMAN = ['i.', 'ii.', 'iii.', 'iv.', 'v.', 'vi.', 'vii.', 'viii.'];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16 first:mt-0 md:mt-24" data-reveal>
      <h2 className="text-[clamp(30px,3vw,40px)] font-medium leading-tight tracking-[-0.04em] text-ink">
        {title}
      </h2>
      <div className="mt-6 text-[18px] leading-[1.75] text-text-2">{children}</div>
    </section>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const video = project.videos?.find(isMp4);
  // Some older projects only have a Loom recording.
  const embed = video ? undefined : project.videos?.find((v) => v.includes('loom.com/embed'));
  const [cover, ...shots] = project.images;
  const pair = shots.slice(0, 2);

  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Company', value: project.company },
    { label: 'Timeline', value: project.dates },
    { label: 'Built with', value: project.tags.slice(0, 5).join(', ') },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  const i = caseStudies.findIndex((p) => p.slug === project.slug);
  const next = caseStudies[(i + 1) % caseStudies.length];
  const hasOverview = Boolean(project.summary) && project.summary !== project.description;

  return (
    <main>
      {/* Intro */}
      <section className="pt-12 pb-16 md:pt-28 md:pb-28">
        <div className="wrap">
          <p className="label-mono text-muted">
            {[project.company ?? project.category, project.dates].filter(Boolean).join(' · ')}
          </p>
          <h1 className="display mt-8 text-ink">
            <ProjectName name={project.name} className="text-accent" />
          </h1>
          <p className="mt-8 max-w-[760px] text-[18px] md:mt-10 md:text-[20px] leading-[1.65] text-text-2">
            {summaryOf(project)}
          </p>

          <dl className="mt-12 grid gap-x-10 gap-y-8 border-t md:mt-16 border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="label-mono text-muted">{f.label}</dt>
                <dd className="mt-3 text-[17px] leading-snug text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-[17px] font-medium">
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="link-u text-ink">
                Open the app ↗
              </a>
            )}
            <Link href="/#work" className="link-u text-ink">
              All work
            </Link>
          </div>
        </div>
      </section>

      {/* Media */}
      {(video || embed || cover) && (
        <section aria-label={`${project.name} demo`} className="bg-band py-16 md:py-24">
          <div className="wrap">
            <div className="relative aspect-video overflow-hidden rounded-[14px] border border-band-line bg-[#1a1a19]">
              {video ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={cover ? cldImage(cover, 1600) : undefined}
                  className="h-full w-full object-cover"
                >
                  <source src={video} type="video/mp4" />
                </video>
              ) : embed ? (
                <iframe
                  src={embed}
                  title={`${project.name} demo video`}
                  loading="lazy"
                  allow="fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <CloudImage
                  src={cover}
                  alt={`${project.name} screenshot`}
                  fill
                  priority
                  sizes="(min-width: 1360px) 1264px, 100vw"
                  className="object-cover object-top"
                />
              )}
            </div>
          </div>
        </section>
      )}

      {/* Story */}
      <div className="py-16 md:py-32">
        <div className="mx-auto max-w-[760px] px-6 md:px-12 lg:px-6">
          {hasOverview && (
            <Block title="Overview">
              <p>{project.description}</p>
            </Block>
          )}
          {project.problem && (
            <Block title="The problem">
              <p>{project.problem}</p>
            </Block>
          )}
          {project.highlights && project.highlights.length > 0 && (
            <Block title="What I built">
              <ol className="border-t border-line">
                {project.highlights.map((h, n) => (
                  <li key={h.title} className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6">
                    <span className="font-serif text-[22px] italic text-muted">{ROMAN[n] ?? `${n + 1}.`}</span>
                    <div>
                      <p className="font-medium text-ink">{h.title}</p>
                      <p className="mt-1">{h.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>
          )}
        </div>

        {pair.length > 0 && (
          <div className="wrap mt-16 md:mt-24">
            <div className={`grid gap-8 ${pair.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {pair.map((src, n) => (
                <figure key={src} data-reveal>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] border border-line bg-surface">
                    <CloudImage
                      src={src}
                      alt={`${project.name} screen ${n + 2}`}
                      fill
                      sizes="(min-width: 768px) 1000px, 160vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="label-mono mt-4 text-muted">
                    {project.name} · screen {n + 2}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div className="mx-auto max-w-[760px] px-6 md:px-12 lg:px-6">
          {project.challenge && (
            <Block title="The hard part">
              <p>{project.challenge}</p>
            </Block>
          )}
          {project.beyond && (
            <Block title="Beyond the code">
              <p>{project.beyond}</p>
            </Block>
          )}
        </div>
      </div>

      {/* Outcome: only real numbers from data.ts */}
      {project.outcome && project.outcome.length > 0 && (
        <section aria-labelledby="outcome-title" className="bg-band py-24 text-band-ink md:py-32">
          <div className="wrap">
            <h2 id="outcome-title" className="label-mono border-b border-band-line pb-4 text-band-muted">
              Outcome
            </h2>
            <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {project.outcome.map((o) => (
                <div key={o.label}>
                  <dd className="font-serif text-[clamp(56px,6vw,88px)] leading-none">{o.value}</dd>
                  <dt className="mt-3 text-band-muted">{o.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {project.lessons && (
        <div className="mx-auto max-w-[760px] px-6 py-24 md:py-32">
          <Block title="Looking back">
            <p>{project.lessons}</p>
          </Block>
        </div>
      )}

      {/* Next project */}
      {next && next.slug !== project.slug && (
        <section className="border-t border-line">
          <Link href={`/work/${next.slug}`} className="group wrap block py-16 md:py-28">
            <span className="label-mono text-muted">Next project</span>
            <span className="mt-4 block text-[clamp(36px,6vw,96px)] [overflow-wrap:break-word] font-medium leading-none tracking-[-0.045em] text-ink">
              <ProjectName name={next.name} className="text-accent" />{' '}
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span>
            </span>
          </Link>
        </section>
      )}
    </main>
  );
}
