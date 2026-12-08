import { ProfileData } from '../data/portfolio';
import { resolveAssetUrl } from '../utils/assets';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  profile: ProfileData;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
          <Reveal className="hidden shrink-0 md:block">
            <div className="h-40 w-40 overflow-hidden rounded-full bg-[var(--surface-muted)] lg:h-44 lg:w-44">
              <img
                src={resolveAssetUrl(profile.aboutImageUrl)}
                alt={profile.aboutImageAlt}
                width={800}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h2
              id="about-heading"
              className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl"
            >
              About
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {profile.aboutParagraph}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
