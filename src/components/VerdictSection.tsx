import { useState, type CSSProperties } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { EXTRA_APOLOGY_NOTES, SAZA_OPTIONS } from '../data/apologyContent';

interface VerdictSectionProps {
  selectedSazas: string[];
  customSaza: string;
  forgiven: boolean;
  forgivenAt: string | null;
  onToggleSaza: (id: string) => void;
  onCustomSazaChange: (value: string) => void;
  onForgive: () => void;
  onResetVerdict: () => void;
}

const CELEBRATION_PIECES = [
  { left: '8%', delay: '0ms', drift: '14px', spin: '120deg', color: '#1E3A68' },
  { left: '18%', delay: '120ms', drift: '-18px', spin: '-140deg', color: '#9A7B4F' },
  { left: '29%', delay: '60ms', drift: '20px', spin: '160deg', color: '#3B6EA5' },
  { left: '42%', delay: '180ms', drift: '-12px', spin: '-110deg', color: '#1E3A68' },
  { left: '54%', delay: '90ms', drift: '16px', spin: '150deg', color: '#9A7B4F' },
  { left: '66%', delay: '150ms', drift: '-22px', spin: '-160deg', color: '#3B6EA5' },
  { left: '78%', delay: '40ms', drift: '12px', spin: '130deg', color: '#1E3A68' },
  { left: '89%', delay: '200ms', drift: '-16px', spin: '-125deg', color: '#9A7B4F' },
];

export function VerdictSection({
  selectedSazas,
  customSaza,
  forgiven,
  forgivenAt,
  onToggleSaza,
  onCustomSazaChange,
  onForgive,
  onResetVerdict,
}: VerdictSectionProps) {
  const [stillUpsetCount, setStillUpsetCount] = useState(0);
  const [copied, setCopied] = useState(false);

  const chosenSazaLabels = [
    ...SAZA_OPTIONS.filter((opt) => selectedSazas.includes(opt.id)).map(
      (opt) => opt.label
    ),
    ...(customSaza.trim() ? [customSaza.trim()] : []),
  ];

  const replyText =
    chosenSazaLabels.length > 0
      ? `Hey Rohit, I read the apology website you made. Okay — 2nd and last chance, friends again! Your saza: ${chosenSazaLabels.join('; ')}.`
      : `Hey Rohit, I read the apology website you made. Okay — 2nd and last chance, friends again! Remember your pakka promise.`;

  const handleCopyReply = async () => {
    try {
      await navigator.clipboard.writeText(replyText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = replyText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const activeExtraNote =
    stillUpsetCount > 0
      ? EXTRA_APOLOGY_NOTES[(stillUpsetCount - 1) % EXTRA_APOLOGY_NOTES.length]
      : null;

  return (
    <section
      id="verdict"
      className="mx-auto max-w-6xl border-t border-[#DDE2EA] px-5 py-14 sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#545E6E]">
          <span>04. Your Call, Harshita</span>
          <span aria-hidden="true">·</span>
          <span>Second &amp; last chance</span>
        </div>

        <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#161B22] [text-wrap:balance] sm:text-4xl">
          Koi si bhi saza de do — bas ek baar baat krlo.
        </h2>

        <p className="mt-4 text-base leading-relaxed text-[#3B4452] sm:text-[17px]">
          Mai bas bolne ke liye nhi, sach me sorry feel kr rha hu. Pick one or
          more punishments below (or write your own), and let me know if I get a
          second and last chance to be your friend again.
        </p>

        {!forgiven ? (
          <div className="mt-8 rounded-2xl border border-[#DDE2EA] bg-white p-6 sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-xl font-medium text-[#161B22]">
                Step 1. Choose Rohit’s saza
              </h3>
              <span className="text-xs tabular-nums text-[#545E6E]">
                {chosenSazaLabels.length} selected
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SAZA_OPTIONS.map((option) => {
                const selected = selectedSazas.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onToggleSaza(option.id)}
                    aria-pressed={selected}
                    className={`flex min-h-[84px] w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-colors duration-150 ${
                      selected
                        ? 'border-[#1E3A68] bg-[#1E3A68]/[0.04]'
                        : 'border-[#DDE2EA] bg-[#F7F8FA]/50 hover:border-[#B8C2D1] hover:bg-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors duration-150 ${
                        selected
                          ? 'border-[#1E3A68] bg-[#1E3A68] text-white'
                          : 'border-[#C5CDD9] bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-[#161B22]">
                        {option.label}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[#545E6E]">
                        {option.detail}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <label
                htmlFor="custom-saza-input"
                className="block text-xs font-medium text-[#545E6E]"
              >
                Or write your own saza (optional)
              </label>
              <input
                id="custom-saza-input"
                type="text"
                value={customSaza}
                onChange={(e) => onCustomSazaChange(e.target.value)}
                placeholder="e.g., Buy me chocolate and apologize properly on call..."
                maxLength={140}
                className="mt-2 min-h-[44px] w-full rounded-lg border border-[#DDE2EA] bg-[#F7F8FA]/60 px-4 py-2.5 text-sm text-[#161B22] placeholder:text-[#8A94A6] transition-colors duration-150 focus:border-[#1E3A68] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="mt-8 border-t border-[#DDE2EA] pt-7">
              <h3 className="font-serif text-xl font-medium text-[#161B22]">
                Step 2. Can we be friends again?
              </h3>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onForgive}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1E3A68] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#152C52]"
                >
                  Give Rohit a 2nd &amp; last chance
                </button>

                <button
                  type="button"
                  onClick={() => setStillUpsetCount((c) => c + 1)}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#DDE2EA] bg-white px-5 py-3 text-sm font-medium text-[#3B4452] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#B8C2D1] hover:text-[#161B22]"
                >
                  Still a little upset — thoda aur manao
                </button>
              </div>

              {activeExtraNote && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-[#DDE2EA] bg-[#F7F8FA] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#545E6E]">
                    <span className="font-medium text-[#1E3A68]">
                      From Rohit
                    </span>
                    <span className="tabular-nums">
                      Note{' '}
                      {((stillUpsetCount - 1) % EXTRA_APOLOGY_NOTES.length) + 1}{' '}
                      of {EXTRA_APOLOGY_NOTES.length}
                    </span>
                  </div>
                  <p className="mt-2 font-serif text-lg text-[#161B22]">
                    {activeExtraNote.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#3B4452]">
                    {activeExtraNote.body}
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="relative mt-8 overflow-hidden rounded-2xl border border-[#1E3A68]/25 bg-white p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden"
            >
              {CELEBRATION_PIECES.map((piece, index) => (
                <span
                  key={index}
                  className="celebration-piece absolute top-0 block h-2.5 w-1.5 rounded-xs"
                  style={
                    {
                      left: piece.left,
                      backgroundColor: piece.color,
                      animationDelay: piece.delay,
                      '--drift': piece.drift,
                      '--spin': piece.spin,
                    } as CSSProperties
                  }
                />
              ))}
            </div>

            <div className="relative">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#545E6E]">
                <span className="font-medium text-[#1E3A68]">
                  Friendship Pact · Accepted
                </span>
                {forgivenAt && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{forgivenAt}</span>
                  </>
                )}
              </div>

              <h3 className="mt-3 font-serif text-2xl font-medium text-[#161B22] sm:text-3xl">
                Thank you for giving me a second &amp; last chance, Harshita.
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#3B4452]">
                I genuinely promise not to take your kindness for granted again.
                Your Zoro is back on duty — and now I can finally look forward
                to wishing you a proper Happy New Year on 31st December.
              </p>

              <div className="mt-6 border-y border-[#DDE2EA] py-5">
                <p className="text-xs font-medium text-[#545E6E]">
                  Agreed saza for Rohit
                </p>
                {chosenSazaLabels.length > 0 ? (
                  <ul className="mt-3 space-y-2 text-sm text-[#161B22]">
                    {chosenSazaLabels.map((label, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-0.5 tabular-nums text-xs font-medium text-[#1E3A68]">
                          0{idx + 1}.
                        </span>
                        <span>{label}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-[#3B4452]">
                    No extra saza chosen — just keep the pakka promise and never
                    repeat this mistake.
                  </p>
                )}
              </div>

              <div className="mt-6 rounded-xl bg-[#F7F8FA] p-4 sm:p-5">
                <p className="text-xs font-medium text-[#545E6E]">
                  Ready-to-send reply for Rohit
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#161B22]">
                  “{replyText}”
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyReply}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E3A68] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#152C52]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Copied — send it to Rohit</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy reply for Rohit</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onResetVerdict}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#DDE2EA] bg-white px-4 py-2.5 text-xs font-medium text-[#545E6E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#B8C2D1] hover:text-[#161B22]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Change saza</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
