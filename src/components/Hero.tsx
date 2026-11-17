import { useScrollReveal } from '@/hooks/useScrollReveal';
import BuyButton from '@/components/BuyButton';
import cover from '@/assets/housebroken-cover.jpg';

export default function Hero() {
  const textRef = useScrollReveal<HTMLDivElement>();
  const coverRef = useScrollReveal<HTMLDivElement>(150);

  return (
    <section id="home" className="section pt-32 lg:pt-48 pb-16 md:pb-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div ref={coverRef} className="flex flex-col items-center gap-8 lg:order-2">
          <div className="animate-float">
            <img
              src={cover}
              alt="Front cover of Housebroken by David Fletcher: a heart monitor showing the outline of a small dog, stamped Based on a True Story"
              width={886}
              height={1332}
              fetchPriority="high"
              className="cover-tilt w-64 sm:w-72 lg:w-[22rem] h-auto rounded-sm"
            />
          </div>
          <BuyButton />
        </div>

        <div ref={textRef} className="text-center lg:text-left lg:order-1 min-w-0">
          <p className="eyebrow mb-5">A Rexie Books release</p>
          <h1 className="text-[2.75rem] sm:text-6xl lg:text-7xl text-ink mb-6">Housebroken</h1>
          <p className="text-xl md:text-2xl text-ink-soft leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6">
            An absurd, unruly comedy that looks like a children&rsquo;s book but reads like nothing
            children should ever get their hands on.
          </p>
          <p className="font-display text-lg text-ink">by David Fletcher</p>
        </div>
      </div>
    </section>
  );
}
