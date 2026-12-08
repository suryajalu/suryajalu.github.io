import { useEffect, useRef } from 'react';
import { ProjectItem } from '../data/portfolio';
import { CloseIcon } from './Icons';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2
              id="project-modal-title"
              className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail studi kasus"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] active:bg-[var(--border)]"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="mt-6">
          <ProjectThumbnail src={project.thumbnail} alt={project.thumbnailAlt} priority />
        </div>

        <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-4">
          <h3 className="font-mono-meta text-xs font-medium text-[var(--ink-muted)]">
            Teknologi
          </h3>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-xs font-medium text-[var(--ink)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 space-y-5">
          <section aria-labelledby="modal-problem-heading">
            <h3
              id="modal-problem-heading"
              className="text-base font-bold text-[var(--ink)] sm:text-lg"
            >
              Masalah
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {project.problem}
            </p>
          </section>

          <section aria-labelledby="modal-solution-heading">
            <h3
              id="modal-solution-heading"
              className="text-base font-bold text-[var(--ink)] sm:text-lg"
            >
              Solusi &amp; Dampak
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {project.solution}
            </p>
          </section>
        </div>

        {!project.noDemo && (
          <div className="mt-8 border-t border-[var(--border)] pt-5">
            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  Live Demo
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-5 text-sm font-medium text-[var(--ink-muted)] opacity-80"
                >
                  Live Demo (Placeholder)
                </button>
              )}
            </div>

            {!project.liveUrl && (
              <p className="mt-3 text-xs text-[var(--ink-muted)]">
                Proyek contoh ini belum menautkan URL eksternal. Isi{' '}
                <code className="font-mono-meta rounded bg-[var(--surface-muted)] px-1 py-0.5 text-[var(--ink)]">
                  liveUrl
                </code>{' '}
                di{' '}
                <code className="font-mono-meta rounded bg-[var(--surface-muted)] px-1 py-0.5 text-[var(--ink)]">
                  src/data/portfolio.ts
                </code>{' '}
                untuk mengaktifkan tombol tautan.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
