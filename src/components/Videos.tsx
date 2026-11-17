import { useScrollReveal } from '@/hooks/useScrollReveal';
import { PULSE_PATH } from '@/components/PulseDivider';

/**
 * Holds one video for now. When the file or link arrives, replace the
 * contents of the screen <div> with a <video> or an embed.
 */
export default function Videos() {
  const headRef = useScrollReveal<HTMLDivElement>();
  const screenRef = useScrollReveal<HTMLDivElement>(150);

  return (
    <section id="videos" className="section" aria-labelledby="videos-heading">
      <div className="max-w-4xl mx-auto">
        <div ref={headRef} className="mb-10 md:mb-12">
          <p className="eyebrow mb-4">Now showing</p>
          <h2 id="videos-heading" className="text-4xl md:text-5xl text-ink">
            Video(s)
          </h2>
        </div>

        {/* Framed like the heart monitor on the cover. */}
        <div ref={screenRef} className="bg-white border-2 border-ink rounded-xl p-3 sm:p-5 shadow-[0_18px_40px_-18px_rgb(21_23_28/0.4)]">
          <div className="relative aspect-video max-w-full bg-monitor rounded-sm overflow-hidden flex flex-col items-center justify-center text-center px-6">
            <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-16 sm:h-24 opacity-40" fill="none" aria-hidden="true">
              <path d={PULSE_PATH} pathLength={1} stroke="#6FCF7C" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="monitor-sweep" />
            </svg>
            <p className="relative font-label text-xs sm:text-sm uppercase tracking-[0.22em] text-pulse mb-2 sm:mb-3 flex items-center gap-2">
              <span className="monitor-blink inline-block w-2 h-2 rounded-full bg-pulse" aria-hidden="true" />
              Coming soon
            </p>
            <p className="relative font-display font-bold text-xl sm:text-3xl text-paper">
              David and his mom
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
