import { useEffect, useRef, useState } from 'react';
import { NavItem } from '../data/portfolio';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';
import { useReveal } from './Reveal';

interface NavbarProps {
  brandName: string;
  items: NavItem[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ brandName, items, theme, onToggleTheme }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const { ref: headerRef, style: headerStyle } = useReveal<HTMLElement>({
    onMount: true,
    y: -16,
    duration: 600,
  });

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const themeLabel = theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';

  return (
    <header
      ref={headerRef}
      style={headerStyle}
      className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-mono-meta inline-flex min-h-[44px] items-center rounded-lg px-2 text-lg leading-none font-semibold tracking-tight text-[var(--ink)] transition-colors hover:text-[var(--accent)] sm:text-xl"
        >
          {brandName}
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] active:bg-[var(--border)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            aria-pressed={theme === 'dark'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--accent)] active:bg-[var(--border)]"
          >
            {theme === 'dark' ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] active:bg-[var(--border)] md:hidden"
          >
            {isMobileMenuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon />}
            <span>{isMobileMenuOpen ? 'Tutup' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi seluler"
          className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] active:bg-[var(--border)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}