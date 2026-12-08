import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type TransitionEvent } from 'react';
import { ProjectItem } from '../data/portfolio';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectCarouselProps {
  projects: ProjectItem[];
  onOpenDetail: (project: ProjectItem, triggerEl: HTMLButtonElement | null) => void;
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

const SWIPE_THRESHOLD = 50;

export function ProjectCarousel({ projects, onOpenDetail }: ProjectCarouselProps) {
  const count = projects.length;
  const [pos, setPos] = useState(count);
  const [animated, setAnimated] = useState(true);
  const [paused, setPaused] = useState(false);

  const realIndex = count === 0 ? 0 : ((pos % count) + count) % count;
  const active = projects[realIndex];
  const extended = [...projects, ...projects, ...projects];

  const drag = useRef({ down: false, startX: 0, moved: false });

  useEffect(() => {
    if (!animated) {
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimated(true));
      });
      return () => cancelAnimationFrame(id);
    }
  }, [animated]);

  useEffect(() => {
    if (count === 0 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      setAnimated(true);
      setPos((prev) => prev + 1);
    }, 3200);

    return () => window.clearInterval(id);
  }, [count, paused]);

  const go = (nextPos: number) => {
    setAnimated(true);
    setPos(nextPos);
  };

  const goToReal = (target: number) => {
    const diffRaw = target - realIndex;
    let diff = diffRaw;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    go(pos + diff);
  };

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || count === 0) return;
    if (pos < count) {
      setAnimated(false);
      setPos(pos + count);
    } else if (pos >= count * 2) {
      setAnimated(false);
      setPos(pos - count);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = { down: true, startX: event.clientX, moved: false };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.down) return;
    if (Math.abs(event.clientX - drag.current.startX) > 10) drag.current.moved = true;
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.down) return;
    const dx = event.clientX - drag.current.startX;
    drag.current.down = false;
    if (Math.abs(dx) > SWIPE_THRESHOLD) go(pos + (dx < 0 ? 1 : -1));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(pos - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(pos + 1);
    }
  };

  const viewportVars = {
    '--w': 'min(78vw, 860px)',
    '--step': 'calc(var(--w) * 0.8)',
  } as CSSProperties;

  const trackStyle: CSSProperties = {
    marginLeft: '50%',
    width: 'max-content',
    transform: `translateX(calc(var(--w) / -2 - ${pos} * var(--step)))`,
  };

  if (!active) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Daftar proyek"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
    >
      <style>{`
        @keyframes pc-fade-up {
          from { opacity: 0; transform: translateY(12px); filter: blur(4px); }
          to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
        }
      `}</style>

      {/* Viewport: slide tengah fokus, slide samping mengintip */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
        onDragStart={(event) => event.preventDefault()}
        style={{ ...viewportVars, touchAction: 'pan-y' }}
        className="overflow-hidden py-8 select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <div
          className={`flex items-center ${animated ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''}`}
          style={trackStyle}
          onTransitionEnd={handleTransitionEnd}
        >
          {extended.map((project, i) => {
            const isActive = i === pos;
            return (
              <div
                key={`${project.slug}-${i}`}
                role={isActive ? 'group' : 'button'}
                aria-roledescription={isActive ? 'slide' : undefined}
                aria-label={
                  isActive
                    ? `${realIndex + 1} dari ${count}: ${project.title}`
                    : `Tampilkan proyek ${project.title}`
                }
                tabIndex={isActive ? -1 : 0}
                onClick={() => {
                  if (drag.current.moved || isActive) return;
                  go(i);
                }}
                onKeyDown={(event) => {
                  if (!isActive && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    go(i);
                  }
                }}
                style={{ marginRight: 'calc(var(--step) - var(--w))' }}
                className={`relative w-[var(--w)] shrink-0 overflow-hidden rounded-2xl border bg-[var(--surface)] ${
                  animated ? 'transition-[transform,filter,opacity,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''
                } ${
                  isActive
                    ? 'z-10 scale-100 cursor-default border-[var(--border-strong)] opacity-100 shadow-2xl'
                    : 'z-0 scale-[0.78] cursor-pointer border-[var(--border)] opacity-60 brightness-75 grayscale hover:opacity-80'
                }`}
              >
                <div className={isActive ? '' : 'pointer-events-none'}>
                  <ProjectThumbnail
                    src={project.thumbnail}
                    alt={project.thumbnailAlt}
                    priority={i >= count && i < count * 2}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kontrol: panah kiri, titik indikator, panah kanan */}
      <div className="mt-2 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(pos - 1)}
          aria-label="Proyek sebelumnya"
          className="inline-flex size-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Chevron direction="left" />
        </button>

        <div className="flex items-center gap-2.5">
          {projects.map((project, i) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => goToReal(i)}
              aria-label={`Proyek ${i + 1}: ${project.title}`}
              aria-current={i === realIndex ? 'true' : undefined}
              className="group flex h-6 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-500 ${
                  i === realIndex
                    ? 'w-8 bg-[var(--accent)]'
                    : 'w-2 bg-[var(--border-strong)] group-hover:bg-[var(--ink-muted)]'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(pos + 1)}
          aria-label="Proyek berikutnya"
          className="inline-flex size-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Chevron direction="right" />
        </button>
      </div>

      {/* Info proyek aktif */}
      <div
        key={active.slug}
        aria-live="polite"
        className="mx-auto mt-10 flex max-w-3xl flex-col items-center px-4 text-center sm:px-6"
        style={{ animation: 'pc-fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both' }}
      >
        <h3 className="mt-4 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
          {active.title}
        </h3>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
          {active.tagline}
        </p>

        <ul
          aria-label={`Teknologi ${active.title}`}
          className="mt-5 flex flex-wrap justify-center gap-2"
        >
          {active.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-medium text-[var(--ink)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={(event) => onOpenDetail(active, event.currentTarget)}
          className="group mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--ink)] px-7 text-sm font-semibold text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:text-base"
        >
          Lihat detail
          <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowIcon />
          </span>
        </button>
      </div>
    </div>
  );
}
