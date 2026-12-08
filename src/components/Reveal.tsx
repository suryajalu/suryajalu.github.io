import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from 'react';

export interface RevealOptions {
  /** Jeda sebelum animasi mulai (ms) */
  delay?: number;
  /** Lama animasi (ms) */
  duration?: number;
  /** Jarak geser awal dalam px (negatif = dari atas) */
  y?: number;
  /** true: langsung jalan saat mount. false: jalan saat masuk layar (scroll) */
  onMount?: boolean;
  /** Seberapa bagian elemen harus kelihatan sebelum animasi jalan (0-1) */
  threshold?: number;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

export function useReveal<T extends HTMLElement>({
  delay = 0,
  duration = 700,
  y = 24,
  onMount = false,
  threshold = 0.15,
}: RevealOptions = {}) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  const [reduced] = useState(prefersReducedMotion);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    if (onMount) {
      // Beri waktu agar state awal (transparan) sempat ter-render dulu
      const t = window.setTimeout(() => setShown(true), 30);
      return () => window.clearTimeout(t);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onMount, threshold, reduced]);

  const style: CSSProperties = reduced
    ? {}
    : {
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : `translateY(${y}px)`,
        transition: `opacity ${duration}ms ease ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      };

  return { ref, style };
}

type RevealProps = RevealOptions &
  Omit<HTMLAttributes<HTMLElement>, 'style'> & {
    as?: ElementType;
    style?: CSSProperties;
    children?: ReactNode;
  };

export function Reveal({
  as: Tag = 'div',
  delay,
  duration,
  y,
  onMount,
  threshold,
  style,
  children,
  ...rest
}: RevealProps) {
  const { ref, style: revealStyle } = useReveal<HTMLElement>({
    delay,
    duration,
    y,
    onMount,
    threshold,
  });

  return (
    <Tag ref={ref} style={{ ...revealStyle, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
