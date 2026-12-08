import { siGithub, siInstagram } from 'simple-icons';
import { ContactLink, ProfileData } from '../data/portfolio';
import { ArrowUpIcon, MailIcon } from './Icons';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  profile: ProfileData;
  links: ContactLink[];
}

const linkedinPath =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

function ContactIcon({ kind }: { kind: ContactLink['kind'] }) {
  const className =
    'size-5 shrink-0 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent)]';

  if (kind === 'email') {
    return <MailIcon className={className} />;
  }

  if (kind === 'github') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d={siGithub.path} />
      </svg>
    );
  }

  if (kind === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d={siInstagram.path} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={linkedinPath} />
    </svg>
  );
}

export function ContactSection({ profile, links }: ContactSectionProps) {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-[var(--border)] py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-6">
            <h2
              id="contact-heading"
              className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl"
            >
              Contact
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {profile.contactPitch}
            </p>
            <p className="mt-6 text-sm font-medium text-[var(--ink)]">
              {profile.location}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <ul className="space-y-1">
              {links.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.kind === 'email' ? undefined : '_blank'}
                    rel={item.kind === 'email' ? undefined : 'noopener noreferrer'}
                    className="group flex min-h-[44px] items-center gap-3 py-2 transition-colors"
                  >
                    <span className="inline-flex items-center">
                      <ContactIcon kind={item.kind} />
                      <span className="sr-only">{item.label}</span>
                    </span>
                    <span className="text-sm font-medium text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors group-hover:text-[var(--accent)] group-hover:decoration-[var(--accent)] sm:text-base">
                      {item.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal
          delay={150}
          className="mt-10 flex flex-col items-start justify-between gap-3 pt-2 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:text-sm"
        >
          <p>© 2026 {profile.name}. All Rights Reserved.</p>
          <a
            href="#top"
            aria-label="Kembali ke atas"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--accent)]"
          >
            <ArrowUpIcon className="size-5" />
          </a>
        </Reveal>
      </div>
    </footer>
  );
}
