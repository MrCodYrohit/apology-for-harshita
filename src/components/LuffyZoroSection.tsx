import { Check } from 'lucide-react';
import { IMAGES, PROMISES } from '../data/apologyContent';
import { EditorialImage } from './EditorialImage';

interface LuffyZoroSectionProps {
  acknowledgedIds: string[];
  onTogglePromise: (id: string) => void;
  onAcknowledgeAll: () => void;
}

export function LuffyZoroSection({
  acknowledgedIds,
  onTogglePromise,
  onAcknowledgeAll,
}: LuffyZoroSectionProps) {
  const allChecked = acknowledgedIds.length === PROMISES.length;

  return (
    <section
      id="luffy-zoro"
      className="mx-auto max-w-6xl border-t border-[#DDE2EA] px-5 py-14 sm:px-8 lg:py-20"
    >
      <div className="max-w-2xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#545E6E]">
          <span>02. Captain &amp; First Mate</span>
          <span aria-hidden="true">·</span>
          <span>Pakka wala promise</span>
        </div>

        <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#161B22] [text-wrap:balance] sm:text-4xl">
          “If you are Luffy, I want to become like Zoro.”
        </h2>

        <p className="mt-4 text-base leading-relaxed text-[#3B4452] sm:text-[17px]">
          Luffy always forgives his friends — please forgive me too. I’m not
          just asking for a free pass; tap any promise below to hold me to my
          word.
        </p>
      </div>

      <div className="mt-8">
        <EditorialImage
          src={IMAGES.luffyZoroHorizon}
          alt="Watercolor landscape of a woven straw hat with a crimson ribbon beside a forest-green sash on a ship railing overlooking an indigo sunrise sea"
          figureLabel="Fig. 03"
          caption="Loyal through every storm — hoping the captain forgives this crewmate."
          aspectClass="aspect-[16/9]"
        />
      </div>

      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-sm text-[#545E6E]">
            <span className="font-medium text-[#161B22]">
              Rohit’s Pakka Promises
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {acknowledgedIds.length} / {PROMISES.length} held to account
            </span>
          </div>

          <button
            type="button"
            onClick={onAcknowledgeAll}
            className="inline-flex min-h-[40px] items-center rounded-lg border border-[#DDE2EA] bg-white px-4 py-2 text-xs font-medium text-[#161B22] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#1E3A68] hover:text-[#1E3A68]"
          >
            {allChecked ? 'Reset checks' : 'Hold Rohit to all 4'}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROMISES.map((item, idx) => {
            const isChecked = acknowledgedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTogglePromise(item.id)}
                aria-pressed={isChecked}
                className={`group flex min-h-[96px] w-full items-start gap-4 rounded-xl border p-5 text-left transition-colors duration-150 ${
                  isChecked
                    ? 'border-[#1E3A68] bg-[#1E3A68]/[0.04]'
                    : 'border-[#DDE2EA] bg-white hover:border-[#B8C2D1]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                    isChecked
                      ? 'border-[#1E3A68] bg-[#1E3A68] text-white'
                      : 'border-[#C5CDD9] bg-white text-transparent group-hover:border-[#1E3A68]'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>

                <span className="flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-medium text-[#161B22]">
                      0{idx + 1}. {item.title}
                    </span>
                    <span className="text-xs font-medium text-[#1E3A68]">
                      {isChecked ? 'Noted' : 'Tap to accept'}
                    </span>
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-[#545E6E]">
                    {item.detail}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
