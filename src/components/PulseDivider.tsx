import { useScrollReveal } from '@/hooks/useScrollReveal';

/** Heart-monitor trace used between sections; echoes the monitor on the cover. */
export const PULSE_PATH =
  'M0 30 H250 l12 -7 l10 7 h16 l9 9 l13 -37 l14 50 l10 -22 h18 l14 -9 l14 9 H650 l12 -7 l10 7 h16 l9 9 l13 -37 l14 50 l10 -22 h18 l14 -9 l14 9 H1200';

export default function PulseDivider() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="pulse-line px-6 md:px-12 lg:px-24" aria-hidden="true">
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="block w-full max-w-7xl mx-auto h-10 md:h-14"
        fill="none"
      >
        <path
          d={PULSE_PATH}
          pathLength={1}
          stroke="currentColor"
          className="text-cover"
          strokeWidth={2}
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
