import { useScrollReveal } from '@/hooks/useScrollReveal';
import BuyButton from '@/components/BuyButton';
import cover from '@/assets/housebroken-cover.jpg';

export default function Books() {
  const headRef = useScrollReveal<HTMLDivElement>();
  const coverRef = useScrollReveal<HTMLDivElement>(100);
  const textRef = useScrollReveal<HTMLDivElement>(250);

  return (
    <section id="books" className="section bg-cover text-paper" aria-labelledby="books-heading">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className="mb-12 md:mb-16">
          <p className="eyebrow !text-tan mb-4">The shelf</p>
          <h2 id="books-heading" className="text-4xl md:text-5xl">
            Book(s) by David Fletcher
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-12 lg:gap-20 items-start">
          <div ref={coverRef} className="flex flex-col items-center gap-8">
            <img
              src={cover}
              alt="Front cover of Housebroken by David Fletcher"
              width={886}
              height={1332}
              loading="lazy"
              className="cover-tilt w-56 sm:w-64 lg:w-full max-w-xs h-auto rounded-sm"
            />
            <BuyButton className="!bg-paper !text-cover hover:!bg-tan hover:!text-ink !shadow-[0_4px_0_#15171C]" />
          </div>

          <div ref={textRef} className="min-w-0">
            <h3 className="text-3xl md:text-4xl mb-6">Housebroken</h3>
            <div className="flex flex-col gap-6 text-lg md:text-xl leading-relaxed text-paper/90 max-w-[62ch]">
              <p>
                Housebroken is an absurd, unruly comedy that looks like a children&rsquo;s book but
                reads like nothing children should ever get their hands on.
              </p>
              <p>
                When Rexie barks, twins Jack and Elliot understand every word, and when the boys
                talk, Rexie understands right back. Their classroom at Coughington Elementary is
                already less than welcoming, thanks to their teacher, Mrs. Binks, and her prize
                pupil, Bobby Beeswax, who is the boys&rsquo; nemesis. When an outbreak of bizarre
                medical conditions threatens the community&rsquo;s already tenuous balance, Jack and
                Elliot need to find answers, and Dr. House ain&rsquo;t walking through that door.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
