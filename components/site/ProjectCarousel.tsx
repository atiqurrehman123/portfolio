'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CloudImage } from '@/components/site/CloudImage';
import { summaryOf, type Project } from '@/lib/projects';
import { SectionLabel } from './SectionLabel';

type Item = Project & { slug: string };

// Pinned, scroll-driven mode only where it feels right: a wide screen, a
// mouse, and no request for reduced motion. Everywhere else it is a normal
// swipeable row.
const PIN_QUERY =
  '(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)';

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Tall project cards in a row. On desktop the row is pinned while the page
 * scrolls, and the mouse wheel moves it sideways, with each screenshot panning
 * inside its card and a slight skew while it moves. A card shows its details
 * on hover; on touch screens the details are always shown.
 */
export function ProjectCarousel({ projects }: { projects: readonly Item[] }) {
  const outer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const distance = useRef(0);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [pinned, setPinned] = useState(false);
  const [height, setHeight] = useState<number>();

  const items = projects.filter((p) => p.images[0]);

  useEffect(() => {
    const mq = matchMedia(PIN_QUERY);
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const ul = track.current;
    // Height is only applied while pinned, so it needs no reset here.
    if (!pinned || !ul) {
      if (ul) {
        ul.style.transform = '';
        ul.style.removeProperty('--skew');
        ul.querySelectorAll('li').forEach((li) => li.style.removeProperty('--px'));
      }
      return;
    }

    const cards = Array.from(ul.children) as HTMLElement[];
    let current = 0;
    let frame = 0;

    const measure = () => {
      const last = cards[cards.length - 1];
      const edge = parseFloat(getComputedStyle(ul).paddingRight) || 0;
      const dist = last ? last.offsetLeft + last.offsetWidth + edge - ul.clientWidth : 0;
      distance.current = Math.max(0, dist);
      setHeight(distance.current + window.innerHeight);
    };

    const progress = () => {
      const el = outer.current;
      if (!el) return 0;
      const span = el.offsetHeight - window.innerHeight;
      return span > 0 ? clamp(-el.getBoundingClientRect().top / span, 0, 1) : 0;
    };

    const tick = () => {
      const p = progress();
      const target = p * distance.current;
      const diff = target - current;
      current = Math.abs(diff) < 0.1 ? target : current + diff * 0.1;

      ul.style.transform = `translate3d(${-current}px,0,0)`;
      ul.style.setProperty('--skew', `${clamp(-diff / 80, -5, 5)}deg`);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;

      const vw = window.innerWidth;
      for (const li of cards) {
        const centre = (li.offsetLeft - current + li.offsetWidth / 2) / vw;
        li.style.setProperty('--px', `${clamp((1 - centre) * 100, 0, 100)}%`);
      }

      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onResize = () => {
      measure();
      kick();
    };

    measure();
    kick();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', onResize);
    };
  }, [pinned, items.length]);

  if (items.length === 0) return null;

  const cardStep = () => {
    const card = track.current?.querySelector('li');
    return card ? card.getBoundingClientRect().width + 20 : 360;
  };

  const scrollByCard = (dir: 1 | -1) => {
    // Pinned: page scroll drives the row 1:1, so scroll the page.
    if (pinned) window.scrollBy({ top: dir * cardStep(), behavior: 'smooth' });
    else track.current?.scrollBy({ left: dir * cardStep(), behavior: 'smooth' });
  };

  // Keyboard users: bring a focused card into view by scrolling the page.
  const onFocusCard = (li: HTMLElement) => {
    if (!pinned || !outer.current) return;
    if (stage.current) stage.current.scrollLeft = 0;
    const top = outer.current.getBoundingClientRect().top + window.scrollY;
    const x = clamp(li.offsetLeft - 80, 0, distance.current);
    window.scrollTo({ top: top + x });
  };

  // Mouse drag for the swipeable (not pinned) row.
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (pinned || e.pointerType !== 'mouse' || e.button !== 0 || !track.current) return;
    drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    const el = track.current;
    if (!d.down || !el) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = 'true';
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
    if (track.current) delete track.current.dataset.dragging;
  };
  // A drag should not also open the card it ended on.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const arrow =
    'grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-ink hover:text-bg';

  return (
    <div ref={outer} style={pinned && height ? { height } : undefined}>
      <div
        ref={stage}
        className={
          pinned
            ? 'sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-[72px]'
            : ''
        }
      >
        <div className="wrap">
          <SectionLabel
            as="h3"
            right={
              <span className="flex items-center gap-4">
                {items.length} more projects
                <span className="hidden gap-2 md:flex">
                  <button type="button" aria-label="Previous projects" className={arrow} onClick={() => scrollByCard(-1)}>
                    ←
                  </button>
                  <button type="button" aria-label="Next projects" className={arrow} onClick={() => scrollByCard(1)}>
                    →
                  </button>
                </span>
              </span>
            }
          >
            More work
          </SectionLabel>
        </div>

        <ul
          ref={track}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={onClickCapture}
          className={`carousel mt-10 flex gap-5 pb-4 ${
            pinned
              ? 'is-pinned will-change-transform'
              : 'snap-x snap-mandatory overflow-x-auto data-[dragging=true]:cursor-grabbing data-[dragging=true]:snap-none data-[dragging=true]:select-none md:cursor-grab'
          }`}
        >
          {items.map((p) => (
            <li
              key={p.slug}
              onFocus={(e) => onFocusCard(e.currentTarget)}
              className="carousel-card w-[78vw] max-w-[340px] shrink-0 snap-start md:w-[min(340px,calc((100svh-260px)*0.75))] md:max-w-none"
            >
              <Link
                href={`/work/${p.slug}`}
                draggable={false}
                className="project-tile group relative block aspect-[3/4] overflow-hidden rounded-[28px] border border-line bg-surface outline-offset-4"
              >
                <CloudImage
                  src={p.images[0]}
                  alt={`${p.name} screenshot`}
                  fill
                  draggable={false}
                  sizes="(min-width: 768px) 1500px, 280vw"
                  style={{ objectPosition: 'var(--px, 0%) 0' }}
                  className="object-cover transition-transform duration-[900ms] ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                />

                <div className="tile-info absolute inset-0 flex flex-col justify-between bg-gradient-to-b from-black/85 via-black/45 to-black/75 p-6 text-white">
                  <div>
                    <p className="label-mono text-white/70">{p.category}</p>
                    <h4 className="mt-3 text-[28px] font-medium leading-tight tracking-[-0.03em]">
                      {p.name}
                    </h4>
                    <p className="mt-3 line-clamp-4 text-[15px] leading-relaxed text-white/85">
                      {summaryOf(p)}
                    </p>
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <ul className="flex flex-wrap gap-2">
                      {p.tags.slice(0, 2).map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-white/25 px-3 py-1 text-[13px] backdrop-blur-sm"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <span aria-hidden="true" className="text-[26px] leading-none">
                      ↘
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {pinned && (
          <div className="wrap mt-6">
            <div className="h-px overflow-hidden bg-line">
              <div ref={bar} className="h-full origin-left scale-x-0 bg-ink" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
