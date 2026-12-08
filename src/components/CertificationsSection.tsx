import { CertificationItem } from '../data/portfolio';
import { Reveal } from './Reveal';

interface CertificationsSectionProps {
  certifications: CertificationItem[];
}

export function CertificationsSection({ certifications }: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-24 py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="certifications-heading"
            className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl"
          >
            Certifications
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)] sm:text-base">
            Sertifikat saya
          </p>
        </Reveal>

        <ul className="mt-6 space-y-3">
          {certifications.map((item, index) => (
            <Reveal
              as="li"
              key={`${item.title}-${item.year}`}
              delay={index * 90}
              className="flex flex-col gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-[var(--ink)] sm:text-base">{item.title}</p>
                <p className="text-sm text-[var(--ink-muted)]">{item.issuer}</p>
                {item.issued || item.expires ? (
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    {item.issued ? `Issued ${item.issued}` : null}
                    {item.issued && item.expires ? ' · ' : null}
                    {item.expires ? `Expires ${item.expires}` : null}
                  </p>
                ) : null}
                {item.credentialUrl ? (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    Show credential
                  </a>
                ) : null}
              </div>

              <span className="font-mono-meta text-xs font-medium tracking-wider text-[var(--ink-muted)] sm:pt-1">
                {item.year}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
