import { ResumeData, ResumeEntry } from '../data/portfolio';
import { Reveal } from './Reveal';

interface ResumeSectionProps {
  resume: ResumeData;
}

function ResumeGroup({
  title,
  items,
  className = '',
}: {
  title: string;
  items: ResumeEntry[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="font-mono-meta text-[11px] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase">
        {title}
      </h3>

      <ul className="mt-4 space-y-4">
        {items.map((item, index) => (
          <li key={`${item.title}-${item.place}-${index}`}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <p className="text-sm font-semibold leading-snug text-[var(--ink)] sm:text-[15px]">
                {item.title}
              </p>
              <p className="font-mono-meta shrink-0 text-[11px] tracking-wide text-[var(--accent)]">
                {item.period}
              </p>
            </div>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">{item.place}</p>
            {item.detail ? (
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                {item.detail}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ResumeSection({ resume }: ResumeSectionProps) {
  return (
    <section id="resume" aria-labelledby="resume-heading" className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <h2
              id="resume-heading"
              className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl"
            >
              Resume
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <ResumeGroup title="Pengalaman" items={resume.experience} />
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:col-span-5">
            <Reveal delay={100}>
              <ResumeGroup title="Pendidikan" items={resume.education} />
            </Reveal>
            <Reveal delay={150}>
              <ResumeGroup title="Organisasi" items={resume.organization} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
