import { type CSSProperties } from 'react';
import {
  siHtml5,
  siJavascript,
  siLaravel,
  siNextdotjs,
  siPhp,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from 'simple-icons';
import { Reveal } from './Reveal';

interface TechItem {
  name: string;
  icon: Pick<SimpleIcon, 'path'>;
  color: string;
  darkColor?: string;
}

const css3Icon: Pick<SimpleIcon, 'path'> = {
  path: 'M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z',
};

const techStack: TechItem[] = [
  { name: 'HTML5', icon: siHtml5, color: '#C2410C', darkColor: '#FB923C' },
  { name: 'CSS3', icon: css3Icon, color: '#1572B6', darkColor: '#60A5FA' },
  { name: 'Javascript', icon: siJavascript, color: '#A16207', darkColor: '#F7DF1E' },
  { name: 'Tailwind CSS', icon: siTailwindcss, color: '#0E7490', darkColor: '#22D3EE' },
  { name: 'React', icon: siReact, color: '#0E7490', darkColor: '#61DAFB' },
  { name: 'TypeScript', icon: siTypescript, color: '#1D4ED8', darkColor: '#60A5FA' },
  { name: 'Next.JS', icon: siNextdotjs, color: 'currentColor' },
  { name: 'Vite', icon: siVite, color: '#7E22CE', darkColor: '#C084FC' },
  { name: 'Laravel', icon: siLaravel, color: '#DC2626', darkColor: '#F87171' },
  { name: 'PHP', icon: siPhp, color: '#4F46E5', darkColor: '#A5B4FC' },
];

function TechChip({ item }: { item: TechItem }) {
  const iconStyle = {
    '--chip-color': item.color,
    '--chip-dark-color': item.darkColor ?? item.color,
  } as CSSProperties;

  return (
    <li className="flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
      <span
        style={iconStyle}
        className="flex size-8 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--chip-color)_12%,transparent)] text-[var(--chip-color)] dark:bg-[color-mix(in_srgb,var(--chip-dark-color)_14%,transparent)] dark:text-[var(--chip-dark-color)]"
      >
        <svg viewBox="0 0 24 24" className="size-4.5" fill="currentColor" aria-hidden="true">
          <path d={item.icon.path} />
        </svg>
      </span>
      <span className="whitespace-nowrap text-sm font-medium text-[var(--ink)]">{item.name}</span>
    </li>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2
            id="skills-heading"
            className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl"
          >
            Skills
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)] sm:text-base">
            Tech Stack
          </p>
        </Reveal>

        <Reveal className="mt-8">
          <div className="marquee-viewport overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="marquee-track flex w-max hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
              <ul aria-label="Tech stack" className="flex gap-3 pr-3">
                {techStack.map((item) => (
                  <TechChip key={item.name} item={item} />
                ))}
              </ul>
              <ul aria-hidden="true" className="marquee-copy flex gap-3 pr-3">
                {techStack.map((item) => (
                  <TechChip key={`${item.name}-copy`} item={item} />
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
