import { useEffect, useRef, type ReactNode } from 'react';

/**
 * A one-line heading scaled so its text runs exactly edge to edge of its
 * container. Publishes the size as --fit-size on the parent, so siblings
 * can position themselves relative to the letters (e.g. overlap them).
 */
export default function FitHeading({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h = ref.current;
    const box = h?.parentElement;
    if (!h || !box) return;

    const fit = () => {
      const available = box.clientWidth;
      if (!available) return;
      // Measure at a known size, then scale linearly to fill the width.
      h.style.fontSize = '100px';
      const measured = h.scrollWidth;
      const size = Math.max(32, Math.floor((available / measured) * 100 * 100) / 100);
      h.style.fontSize = `${size}px`;
      box.style.setProperty('--fit-size', `${size}px`);
    };

    fit();
    document.fonts?.ready.then(fit).catch(() => {});
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  return (
    <h1 ref={ref} className={`fit-heading ${className}`}>
      {children}
    </h1>
  );
}
