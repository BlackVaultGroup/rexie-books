import { useScrollReveal } from '@/hooks/useScrollReveal';

/** Files in public/video, served next to index.html. */
const VIDEO_SRC = `${import.meta.env.BASE_URL}video/david-and-mom.mp4`;
const POSTER_SRC = `${import.meta.env.BASE_URL}video/david-and-mom-poster.jpg`;

export default function Videos() {
  const textRef = useScrollReveal<HTMLDivElement>();
  const screenRef = useScrollReveal<HTMLDivElement>(150);

  return (
    <section id="videos" className="section" aria-labelledby="videos-heading">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-10 md:gap-16 items-center">
        <div ref={textRef} className="min-w-0 md:order-2">
          <p className="eyebrow mb-4">Now showing</p>
          <h2 id="videos-heading" className="text-4xl md:text-5xl text-ink mb-6">
            Video(s)
          </h2>
          <h3 className="text-2xl text-ink mb-3">David and his mom</h3>
          <p className="text-lg text-ink-soft leading-relaxed max-w-[44ch]">
            Twenty-eight seconds on what Housebroken is, and who it is not for.
          </p>
          <p className="mt-4 text-sm font-medium text-stamp">
            Contains language Mrs.&nbsp;Binks would not approve of.
          </p>
        </div>

        {/* Framed like the heart monitor on the cover; the clip is vertical (9:16). */}
        <div ref={screenRef} className="min-w-0 flex justify-center md:order-1">
          <div className="w-full max-w-[22rem] bg-white border-2 border-ink rounded-xl p-3 sm:p-4 shadow-[0_18px_40px_-18px_rgb(21_23_28/0.4)]">
            <video
              className="block w-full aspect-[9/16] bg-monitor rounded-sm"
              src={VIDEO_SRC}
              poster={POSTER_SRC}
              controls
              playsInline
              preload="metadata"
              width={720}
              height={1280}
              aria-label="David and his mom: a 28-second video about Housebroken, with captions"
            >
              Your browser cannot play this video.{' '}
              <a href={VIDEO_SRC} className="underline">
                Download it instead
              </a>
              .
            </video>
            <div className="mt-3 flex items-center justify-between font-label text-xs uppercase tracking-[0.18em] text-ink-soft">
              <span className="flex items-center gap-2">
                <span className="monitor-blink inline-block w-2 h-2 rounded-full bg-stamp" aria-hidden="true" />
                Video 01
              </span>
              <span className="tabular-nums">0:28</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
