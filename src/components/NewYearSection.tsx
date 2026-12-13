import { useEffect, useState } from 'react';
import { IMAGES } from '../data/apologyContent';
import { EditorialImage } from './EditorialImage';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isDec31: boolean;
  targetYear: number;
}

function getCountdownToDec31(): CountdownParts {
  const now = new Date();
  const year = now.getFullYear();
  const isDec31 = now.getMonth() === 11 && now.getDate() === 31;

  if (isDec31) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isDec31: true,
      targetYear: year,
    };
  }

  const target = new Date(year, 11, 31, 0, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isDec31: false, targetYear: year };
}

export function NewYearSection() {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getCountdownToDec31()
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownToDec31());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="new-year"
      className="mx-auto max-w-6xl border-t border-[#DDE2EA] px-5 py-14 sm:px-8 lg:py-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-5">
          <EditorialImage
            src={IMAGES.newYearSky}
            alt="Quiet gouache illustration of warm golden paper lanterns drifting across a midnight indigo winter sky over calm water"
            figureLabel="Fig. 04"
            caption="Wishing every dream of yours comes true this year."
            aspectClass="aspect-[4/3]"
          />
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#545E6E]">
            <span>03. Advance New Year Wish</span>
            <span aria-hidden="true">·</span>
            <span>31st December</span>
          </div>

          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#161B22] [text-wrap:balance] sm:text-4xl">
            Happy New Year in advance, Harshita.
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3B4452] sm:text-[17px] sm:leading-[1.8]">
            May this coming year make all your dreams come true. Still, I don’t
            want this advance note to be the last message between us —{' '}
            <span className="font-medium text-[#161B22]">
              I really want to wish you a Happy New Year on 31st December
            </span>
            , once we’re talking as friends again.
          </p>

          <div className="mt-8 rounded-xl border border-[#DDE2EA] bg-white p-5 sm:p-6">
            {countdown.isDec31 ? (
              <div>
                <p className="font-serif text-xl font-medium text-[#1E3A68]">
                  31st December is here.
                </p>
                <p className="mt-1 text-sm text-[#545E6E]">
                  Happy New Year, Harshita — hoping I get to wish you directly
                  today.
                </p>
              </div>
            ) : (
              <div>
                <p className="text-xs font-medium text-[#545E6E]">
                  Time remaining until 31st December {countdown.targetYear}
                </p>
                <div className="mt-4 grid grid-cols-4 gap-3 sm:gap-5">
                  {[
                    { label: 'Days', value: pad(countdown.days) },
                    { label: 'Hours', value: pad(countdown.hours) },
                    { label: 'Minutes', value: pad(countdown.minutes) },
                    { label: 'Seconds', value: pad(countdown.seconds) },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-lg bg-[#F7F8FA] px-2 py-3 text-center sm:px-3 sm:py-4"
                    >
                      <div className="font-serif text-2xl font-medium tabular-nums text-[#161B22] sm:text-3xl">
                        {unit.value}
                      </div>
                      <div className="mt-1 text-xs text-[#545E6E]">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
