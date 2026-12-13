import { ArrowDown } from 'lucide-react';
import { IMAGES } from '../data/apologyContent';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 lg:pt-16 lg:pb-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <h1 className="font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[#161B22] [text-wrap:balance]">
            I’m really sorry, Harshita.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#3B4452] sm:text-[17px] sm:leading-[1.75]">
            I built this little website just to apologize properly. I never
            wanted to hurt you or cross a line — I genuinely regret what I did,
            and I’m hoping for just one second and last chance to be friends
            again.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#letter"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E3A68] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#152C52]"
            >
              <span>Read the letter</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#verdict"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#1E3A68] underline decoration-[#1E3A68]/35 underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:decoration-[#1E3A68]"
            >
              Skip to pick my saza
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <EditorialImage
            src={IMAGES.heroLetter}
            alt="Watercolor editorial illustration of a folded handwritten letter tied with deep indigo twine next to a teacup on a sunlit desk"
            figureLabel="Fig. 01"
            caption="Written sincerely, hoping for one conversation."
            aspectClass="aspect-[4/3]"
            priority
          />
        </div>
      </div>
    </section>
  );
}
