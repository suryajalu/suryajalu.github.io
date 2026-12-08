import { useEffect, useRef, useState } from 'react';

interface WelcomeScreenProps {
  text?: string;
  subtitle?: string;
  /** Gambar yang di-preload selama welcome tampil */
  preloadImages?: string[];
  /** Waktu minimum tampil (ms) */
  minDuration?: number;
  /** Batas maksimum tampil walau belum selesai load (ms) */
  maxDuration?: number;
  /** Lama transisi keluar (ms) */
  exitDuration?: number;
  /** Dipanggil saat welcome mulai menghilang: saatnya isi web di-mount */
  onLeave?: () => void;
  /** Dipanggil saat welcome sudah benar-benar hilang */
  onDone?: () => void;
}

type Phase = 'show' | 'leaving' | 'gone';

function preload(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve(); // jangan sampai welcome nyangkut
    img.src = src;
  });
}

export function WelcomeScreen({
  text = 'Welcome',
  subtitle,
  preloadImages = [],
  minDuration = 2200,
  maxDuration = 5000,
  exitDuration = 900,
  onLeave,
  onDone,
}: WelcomeScreenProps) {
  const [phase, setPhase] = useState<Phase>('show');

  // Simpan callback di ref supaya efek di bawah tidak ke-reset
  const onLeaveRef = useRef(onLeave);
  const onDoneRef = useRef(onDone);
  onLeaveRef.current = onLeave;
  onDoneRef.current = onDone;

  const imagesKey = preloadImages.join('|');

  useEffect(() => {
    const reduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const min = reduced ? 500 : minDuration;

    let minPassed = false;
    let pageLoaded = document.readyState === 'complete';
    let imagesLoaded = preloadImages.length === 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setPhase('leaving');
      onLeaveRef.current?.();
    };
    const check = () => {
      if (minPassed && pageLoaded && imagesLoaded) finish();
    };

    const minTimer = window.setTimeout(() => {
      minPassed = true;
      check();
    }, min);
    const maxTimer = window.setTimeout(finish, maxDuration);

    const onLoad = () => {
      pageLoaded = true;
      check();
    };
    if (!pageLoaded) window.addEventListener('load', onLoad);

    if (!imagesLoaded) {
      Promise.all(preloadImages.map(preload)).then(() => {
        imagesLoaded = true;
        check();
      });
    }

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener('load', onLoad);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minDuration, maxDuration, imagesKey]);

  useEffect(() => {
    if (phase !== 'leaving') return;
    const t = window.setTimeout(() => {
      setPhase('gone');
      onDoneRef.current?.();
    }, exitDuration);
    return () => window.clearTimeout(t);
  }, [phase, exitDuration]);

  // Kunci scroll selama welcome tampil
  useEffect(() => {
    if (phase === 'gone') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  if (phase === 'gone') return null;

  const leaving = phase === 'leaving';
  const blur = leaving ? 'blur(0px)' : 'blur(24px)';

  return (
    <div
      role="status"
      aria-label={text}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
      style={{
        // Saat tampil: solid, isi web tidak kelihatan.
        // Saat keluar: memudar + blur mengecil, isi web "mengfokus" di belakangnya.
        backgroundColor: `color-mix(in oklab, var(--bg) ${leaving ? 0 : 100}%, transparent)`,
        backdropFilter: blur,
        WebkitBackdropFilter: blur,
        transition: `background-color ${exitDuration}ms ease, backdrop-filter ${exitDuration}ms ease, -webkit-backdrop-filter ${exitDuration}ms ease`,
        pointerEvents: leaving ? 'none' : 'auto',
      }}
    >
      <style>{`
        @keyframes welcome-letter {
          from { opacity: 0; filter: blur(14px); transform: translateY(18px) scale(0.96); }
          to   { opacity: 1; filter: blur(0);    transform: translateY(0)    scale(1); }
        }
        @keyframes welcome-sub {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes welcome-glow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50%      { transform: translate(24px, -18px) scale(1.08); }
        }
      `}</style>

      {/* Dekorasi blur lembut di latar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: leaving ? 0 : 1,
          transition: `opacity ${exitDuration * 0.6}ms ease`,
        }}
      >
        <div
          className="absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-[70%] -translate-y-[60%] rounded-full bg-[var(--ink)] opacity-[0.07] blur-3xl"
          style={{ animation: 'welcome-glow 6s ease-in-out infinite' }}
        />
        <div
          className="absolute top-1/2 left-1/2 h-[26rem] w-[26rem] -translate-x-[20%] -translate-y-[30%] rounded-full bg-[var(--ink)] opacity-[0.05] blur-3xl"
          style={{ animation: 'welcome-glow 7.5s ease-in-out infinite reverse' }}
        />
      </div>

      <div
        className="relative flex flex-col items-center"
        style={{
          opacity: leaving ? 0 : 1,
          transform: leaving ? 'scale(1.05)' : 'scale(1)',
          transition: `opacity ${exitDuration * 0.55}ms ease, transform ${exitDuration}ms ease`,
        }}
      >
        <h2
          aria-hidden="true"
          className="text-[clamp(2.75rem,10vw,6rem)] leading-none font-bold tracking-tight text-[var(--ink)]"
        >
          {Array.from(text).map((ch, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                opacity: 0,
                animation: 'welcome-letter 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
                animationDelay: `${0.15 + i * 0.07}s`,
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h2>

        {subtitle ? (
          <p
            aria-hidden="true"
            className="mt-4 text-base text-[var(--ink-muted)] sm:text-lg"
            style={{
              opacity: 0,
              animation: 'welcome-sub 0.7s ease forwards',
              animationDelay: `${0.3 + text.length * 0.07}s`,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}