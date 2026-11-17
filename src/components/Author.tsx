import { useScrollReveal } from '@/hooks/useScrollReveal';
import portrait from '@/assets/david-fletcher.jpg';

export default function Author() {
  const imageRef = useScrollReveal<HTMLDivElement>();
  const textRef = useScrollReveal<HTMLDivElement>(150);

  return (
    <section id="author" className="section" aria-labelledby="author-heading">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20 items-center">
        <div ref={imageRef} className="flex justify-center lg:justify-start">
          <div className="relative w-64 sm:w-80 lg:w-full max-w-sm">
            {/* The tan block slides in first, then the portrait wipes up over it. */}
            <div className="portrait-backing absolute -bottom-4 -left-4 w-full h-full bg-tan rounded-sm" aria-hidden="true" />
            <img
              src={portrait}
              alt="David Fletcher, seated on a stool, wearing glasses and a black mock-neck sweater"
              width={1000}
              height={1386}
              loading="lazy"
              className="portrait-photo relative w-full h-auto rounded-sm"
            />
          </div>
        </div>

        <div ref={textRef} className="min-w-0">
          <p className="eyebrow mb-4">About the Author</p>
          <h2 id="author-heading" className="text-4xl md:text-5xl text-ink mb-8">
            David Fletcher
          </h2>
          <p className="text-lg md:text-xl text-ink-soft leading-relaxed max-w-[62ch]">
            David Fletcher writes absurdist fiction for adults. He was born and raised in Eugene,
            Oregon. When he was 20 years old, he had a chance meeting with author Ken Kesey (
            <cite>One Flew Over the Cuckoo&rsquo;s Nest</cite>, <cite>Sometimes a Great Notion</cite>
            ). During the visit, Kesey performed a magic trick wherein he seemingly made a drinking
            glass pass through the dining room table. As a result, David totally immersed himself in
            the study of magic. A day later, when that didn&rsquo;t pan out, he gave up and began
            writing.
          </p>
        </div>
      </div>
    </section>
  );
}
