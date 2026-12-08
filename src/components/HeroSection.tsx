import { useState } from 'react';
import Lanyard from './Lanyard';
import FoldText from './FoldText';
import { Reveal } from './Reveal';
import { ProfileData } from '../data/portfolio';
import { resolveAssetUrl } from '../utils/assets';
import { DownloadIcon } from './Icons';

interface HeroSectionProps {
  profile: ProfileData;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative w-full pt-10 pb-14 md:pt-16 md:pb-20"
    >
      {/* Layer Lanyard full lebar layar (kiri ke kanan) di desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden w-full lg:block"
      >
        <Lanyard
          frontImage={resolveAssetUrl(profile.lanyardImageUrl)}
          backImage={resolveAssetUrl('/images/slogo.png')}
          imageFit="cover"
          // Geser fokus foto lanyard: 0 = kiri/atas, 1 = kanan/bawah.
          imagePosition={{ x: 0.5, y: 0.2 }}
          orientation="portrait"
          finish="matte"
          cardColor="#373737ff"
          strapColor="#0F766E"
          anchor="right"
          size={0.52}
          strapLength={0.45}
          gravity={1}
          breeze={0.35}
          className="h-full w-full"
        />
      </div>

      {/* Konten utama tetap terpusat di max-w-6xl */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal
              as="p"
              onMount
              className="font-mono-meta text-sm font-medium tracking-wide text-[var(--accent)]"
            >
              {profile.role}
            </Reveal>

            <h1
              id="hero-heading"
              className="mt-3 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.1] font-bold tracking-tight text-[var(--ink)]"
            >
              <FoldText
                text={profile.name}
                splitBy="char"
                trigger="mount"
                hoverRefold
                fontSize="inherit"
                fontWeight="inherit"
                color="inherit"
                style={{ lineHeight: 1.1, letterSpacing: '-0.025em' }}
              />
            </h1>

            <Reveal
              as="p"
              onMount
              delay={700}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
            >
              {profile.heroSummary}
            </Reveal>

            <Reveal onMount delay={950} className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)] active:opacity-90 sm:text-base"
              >
                Lihat Proyek
              </a>
              <a
                href={resolveAssetUrl(profile.cvUrl)}
                download={profile.cvFileName}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-6 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] active:bg-[var(--border)] sm:text-base"
              >
                <DownloadIcon />
                <span>Download CV</span>
              </a>
            </Reveal>
          </div>

          <Reveal
            as="aside"
            onMount
            delay={400}
            aria-label="Kartu identitas profil"
            className="lg:col-span-5"
          >
            <div className="hidden h-[560px] w-full lg:block" />

            <div className="mx-auto w-56 sm:w-64 lg:hidden">
              <div className="aspect-square w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-muted)]">
                {avatarFailed ? (
                  <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-[var(--ink-muted)]">
                    Foto profil tidak dapat dimuat.
                  </div>
                ) : (
                  <img
                    src={resolveAssetUrl(profile.avatarUrl)}
                    alt={profile.avatarAlt}
                    width={480}
                    height={480}
                    // React 18 membuang prop camelCase ini; atribut lowercase yang benar-benar dirender.
                    {...{ fetchpriority: 'high' }}
                    onError={() => setAvatarFailed(true)}
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}