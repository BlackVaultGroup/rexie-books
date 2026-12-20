import { useEffect, useRef } from 'react';
import cover from '@/assets/housebroken-cover.jpg';
import spine from '@/assets/housebroken-spine.jpg';

/** Resting angle: turned enough to show the real spine. */
const REST = { x: 4, y: 22 };
/** How far the book follows the pointer, in degrees. */
const RANGE = { x: 9, y: 16 };

/**
 * A solid 3D copy of the book: front cover, spine, page edges and back,
 * built from CSS transforms. It swings in on load, then follows the mouse
 * and drifts gently when nobody is pointing at it.
 */
export default function Book3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const book = bookRef.current;
    if (!stage || !book) return;

    const apply = (rx: number, ry: number, gx: number, gy: number) => {
      book.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      book.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      book.style.setProperty('--gx', `${gx.toFixed(1)}%`);
      book.style.setProperty('--gy', `${gy.toFixed(1)}%`);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply(REST.x, REST.y, 30, 20);
      return;
    }

    // Current and target state: x/y rotation plus the glare position.
    const cur = { x: REST.x, y: 68, gx: 30, gy: 20 };
    const aim = { x: REST.x, y: REST.y, gx: 30, gy: 20 };
    let lastPointer = -Infinity;
    let visible = true;
    let raf = 0;

    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      // With no recent mouse movement, drift slowly around the resting angle.
      if (now - lastPointer > 2500) {
        const t = now / 1000;
        aim.x = REST.x + Math.sin(t * 0.6) * 2.5;
        aim.y = REST.y + Math.sin(t * 0.45) * 6;
        aim.gx = 30 + Math.sin(t * 0.45) * 12;
        aim.gy = 20;
      }
      const ease = 0.07;
      cur.x += (aim.x - cur.x) * ease;
      cur.y += (aim.y - cur.y) * ease;
      cur.gx += (aim.gx - cur.gx) * ease;
      cur.gy += (aim.gy - cur.gy) * ease;
      apply(cur.x, cur.y, cur.gx, cur.gy);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = stage.getBoundingClientRect();
      const reach = Math.max(r.width, 520);
      const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / reach));
      const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / reach));
      aim.x = REST.x - ny * RANGE.x;
      aim.y = REST.y + nx * RANGE.y;
      aim.gx = 50 + nx * 45;
      aim.gy = 40 + ny * 45;
      lastPointer = performance.now();
      start();
    };

    // Stop animating while the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(stage);

    window.addEventListener('pointermove', onMove, { passive: true });
    start();

    return () => {
      window.removeEventListener('pointermove', onMove);
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={stageRef} className="book-stage">
      <div className="book-float">
        <div ref={bookRef} className="book3d">
          <div className="book3d-face book3d-back" aria-hidden="true" />
          <div className="book3d-face book3d-pages" aria-hidden="true" />
          <div className="book3d-face book3d-top" aria-hidden="true" />
          <div className="book3d-face book3d-bottom" aria-hidden="true" />
          <img
            className="book3d-face book3d-spine"
            src={spine}
            alt=""
            aria-hidden="true"
            width={48}
            height={1332}
          />
          <div className="book3d-face book3d-front">
            <img
              src={cover}
              alt="Front cover of Housebroken by David Fletcher: a heart monitor showing the outline of a small dog, stamped Based on a True Story"
              width={886}
              height={1332}
              fetchPriority="high"
            />
            <span className="book3d-glare" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="book-shadow" aria-hidden="true" />
    </div>
  );
}
