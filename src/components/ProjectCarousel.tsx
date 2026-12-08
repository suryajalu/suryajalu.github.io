import { useState, type CSSProperties, type KeyboardEvent } from 'react';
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

export function ProjectCarousel({ projects, onOpenDetail }: ProjectCarouselProps) {
  const count = projects.length;
  const [index, setIndex] = useState(0);

  // Indeks selalu dijepit ke rentang yang valid: tidak ada posisi liar
  // yang bisa menggeser track keluar dari viewport.
  const activeIndex = Math.max(0, Math.min(index, count - 1));
  const active = projects[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === count - 1;

  const goTo = (next: number) => {
    setIndex(Math.max(0, Math.min(count - 1, next)));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(activeIndex + 1);
    }
  };

  const viewportVars = {
    '--w': 'min(78vw, 860px)',
    '--step': 'calc(var(--w) * 0.8)',
    WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
    maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
  } as CSSProperties;

  const trackStyle: CSSProperties = {
    marginLeft: '50%',
    width: 'max-content',
    transform: `translateX(calc(var(--w) / -2 - ${activeIndex} * var(--step)))`,
  };

  if (!active) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Daftar proyek"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
    >
      <style>{`
        @keyframes pc-fade-up {
          from { opacity: 0; transform: translateY(12px); filter: blur(4px); }
          to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
        }
      `}</style>

      {/* Viewport: slide tengah fokus, slide samping mengintip */}
      <div style={viewportVars} className="overflow-hidden py-8">
        <div
          className="flex items-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={trackStyle}
        >
          {projects.map((project, i) => {
            const isActive = i === activeIndex;
            return (
              <div
                key={project.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} dari ${count}: ${project.title}`}
                aria-hidden={isActive ? undefined : true}
                style={{ marginRight: 'calc(var(--step) - var(--w))' }}
                className={`relative w-[var(--w)] shrink-0 overflow-hidden rounded-2xl border bg-[var(--surface)] transition-[transform,filter,opacity,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? 'z-10 border-[var(--border-strong)] opacity-100 shadow-2xl'
                    : 'z-0 scale-[0.78] border-[var(--border)] opacity-60 brightness-75 grayscale'
                }`}
              >
                <ProjectThumbnail
                  src={project.thumbnail}
                  alt={project.thumbnailAlt}
                  priority={Math.abs(i - activeIndex) <= 1}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Kontrol: panah kiri, titik indikator, panah kanan */}
      <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          disabled={isFirst}
          aria-label="Proyek sebelumnya"
          className="inline-flex size-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:border-[var(--border)] disabled:bg-[var(--surface-muted)] disabled:text-[var(--ink-muted)] disabled:opacity-50"
        >
          <Chevron direction="left" />
        </button>

        <div className="flex items-center">
          {projects.map((project, i) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Proyek ${i + 1}: ${project.title}`}
              aria-current={i === activeIndex ? 'true' : undefined}
              className="group flex h-11 min-w-11 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-500 ${
                  i === activeIndex
                    ? 'w-8 bg-[var(--accent)]'
                    : 'w-2 bg-[var(--border-strong)] group-hover:bg-[var(--ink-muted)]'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          disabled={isLast}
          aria-label="Proyek berikutnya"
          className="inline-flex size-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:border-[var(--border)] disabled:bg-[var(--surface-muted)] disabled:text-[var(--ink-muted)] disabled:opacity-50"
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
