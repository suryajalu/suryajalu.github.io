import { useState } from 'react';
import { resolveAssetUrl } from '../utils/assets';

interface ProjectThumbnailProps {
  src: string;
  alt: string;
  priority?: boolean;
}

export function ProjectThumbnail({ src, alt, priority = false }: ProjectThumbnailProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [retryCount, setRetryCount] = useState(0);

  const imageUrl = retryCount > 0 ? `${resolveAssetUrl(src)}?retry=${retryCount}` : resolveAssetUrl(src);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-muted)]">
      {status === 'loading' && (
        <div
          aria-live="polite"
          className="absolute inset-0 flex items-center justify-center text-xs font-medium text-[var(--ink-muted)]"
        >
          Memuat pratinjau...
        </div>
      )}

      {status === 'error' ? (
        <div
          role="status"
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center"
        >
          <p className="text-sm font-medium text-[var(--ink)]">
            Pratinjau gambar gagal dimuat.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatus('loading');
              setRetryCount((count) => count + 1);
            }}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
          >
            Muat ulang gambar
          </button>
        </div>
      ) : (
        <img
          src={imageUrl}
          alt={alt}
          width={800}
          height={500}
          loading={priority ? 'eager' : 'lazy'}
          draggable={false}
          onDragStart={(event) => event.preventDefault()}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`h-full w-full object-cover transition-opacity duration-200 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
