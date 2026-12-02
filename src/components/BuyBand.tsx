import { useScrollReveal } from '@/hooks/useScrollReveal';
import BuyButton from '@/components/BuyButton';
import cover from '@/assets/housebroken-cover.jpg';

/** Closing call to action at the bottom of the page, above the footer. */
export default function BuyBand() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="buy" className="bg-cover text-paper px-6 md:px-12 lg:px-24 py-16 md:py-20" aria-labelledby="buy-heading">
      <div
        ref={ref}
        className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-14 text-center md:text-left"
      >
        <img
          src={cover}
          alt="Front cover of Housebroken by David Fletcher"
          width={886}
          height={1332}
          loading="lazy"
          className="w-36 md:w-40 h-auto rounded-sm shrink-0 -rotate-3 shadow-[0_18px_36px_-12px_rgb(0_0_0/0.5)] transition-transform duration-500 hover:rotate-0 hover:scale-105"
        />
        <div className="min-w-0 flex-1">
          <p className="eyebrow !text-tan mb-3">Now available</p>
          <h2 id="buy-heading" className="text-3xl md:text-5xl mb-4">
            Take it home.
            <br />
            It&rsquo;s already housebroken.
          </h2>
          <p className="text-lg md:text-xl text-paper/85 leading-relaxed max-w-[46ch] mx-auto md:mx-0">
            An absurd, unruly comedy that looks like a children&rsquo;s book but reads like nothing
            children should ever get their hands on.
          </p>
        </div>
        <BuyButton tone="inverse" className="shrink-0" />
      </div>
    </section>
  );
}
