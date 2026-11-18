import { useScrollReveal } from '@/hooks/useScrollReveal';
import BuyButton from '@/components/BuyButton';
import Book3D from '@/components/Book3D';
import PatientChart from '@/components/PatientChart';

export default function Hero() {
  const bookRef = useScrollReveal<HTMLDivElement>();
  const textRef = useScrollReveal<HTMLDivElement>(150);
  const chartRef = useScrollReveal<HTMLDivElement>(300);

  return (
    <section id="home" className="section pt-36 lg:pt-44 pb-16 md:pb-24">
      <div className="max-w-6xl mx-auto">
        <div ref={bookRef} className="flex flex-col items-center gap-10">
          <Book3D />
          <BuyButton />
        </div>

        {/* The book summary sits directly under the cover, with the patient chart beside it. */}
        <div
          id="book"
          className="mt-20 lg:mt-28 grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 lg:gap-16 items-center"
        >
          <div ref={textRef} className="min-w-0 flex flex-col gap-6 max-w-[62ch]">
            <div>
              <p className="eyebrow mb-4">A Rexie Books release</p>
              <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl text-ink mb-3">Housebroken</h1>
              <p className="font-display text-lg text-ink-soft">by David Fletcher</p>
            </div>
            <p className="text-xl md:text-2xl text-ink leading-relaxed">
              Housebroken is an absurd, unruly comedy that looks like a children&rsquo;s book but
              reads like nothing children should ever get their hands on.
            </p>
            <p className="text-lg md:text-xl text-ink-soft leading-relaxed">
              When Rexie barks, twins Jack and Elliot understand every word, and when the boys talk,
              Rexie understands right back. Their classroom at Coughington Elementary is already less
              than welcoming, thanks to their teacher, Mrs. Binks, and her prize pupil, Bobby
              Beeswax, who is the boys&rsquo; nemesis. When an outbreak of bizarre medical conditions
              threatens the community&rsquo;s already tenuous balance, Jack and Elliot need to find
              answers, and Dr. House ain&rsquo;t walking through that door.
            </p>
          </div>

          <div ref={chartRef} className="min-w-0 flex justify-center lg:justify-end">
            <PatientChart />
          </div>
        </div>
      </div>
    </section>
  );
}
