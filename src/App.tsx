import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { PROMISES } from './data/apologyContent';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { ApologyLetterSection } from './components/ApologyLetterSection';
import { LuffyZoroSection } from './components/LuffyZoroSection';
import { NewYearSection } from './components/NewYearSection';
import { VerdictSection } from './components/VerdictSection';

interface SavedApologyState {
  acknowledgedPromises: string[];
  selectedSazas: string[];
  customSaza: string;
  forgiven: boolean;
  forgivenAt: string | null;
}

const STORAGE_KEY = 'harshita_rohit_apology_v1';

const DEFAULT_STATE: SavedApologyState = {
  acknowledgedPromises: [],
  selectedSazas: ['full-daat'],
  customSaza: '',
  forgiven: false,
  forgivenAt: null,
};

function loadInitialState(): SavedApologyState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<SavedApologyState>;
    return {
      acknowledgedPromises: Array.isArray(parsed.acknowledgedPromises)
        ? parsed.acknowledgedPromises
        : DEFAULT_STATE.acknowledgedPromises,
      selectedSazas: Array.isArray(parsed.selectedSazas)
        ? parsed.selectedSazas
        : DEFAULT_STATE.selectedSazas,
      customSaza:
        typeof parsed.customSaza === 'string'
          ? parsed.customSaza
          : DEFAULT_STATE.customSaza,
      forgiven: Boolean(parsed.forgiven),
      forgivenAt:
        typeof parsed.forgivenAt === 'string' ? parsed.forgivenAt : null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<SavedApologyState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }, [state]);

  const handleTogglePromise = (id: string) => {
    setState((prev) => {
      const exists = prev.acknowledgedPromises.includes(id);
      return {
        ...prev,
        acknowledgedPromises: exists
          ? prev.acknowledgedPromises.filter((item) => item !== id)
          : [...prev.acknowledgedPromises, id],
      };
    });
  };

  const handleAcknowledgeAll = () => {
    setState((prev) => ({
      ...prev,
      acknowledgedPromises:
        prev.acknowledgedPromises.length === PROMISES.length
          ? []
          : PROMISES.map((p) => p.id),
    }));
  };

  const handleToggleSaza = (id: string) => {
    setState((prev) => {
      const exists = prev.selectedSazas.includes(id);
      return {
        ...prev,
        selectedSazas: exists
          ? prev.selectedSazas.filter((item) => item !== id)
          : [...prev.selectedSazas, id],
      };
    });
  };

  const handleCustomSazaChange = (value: string) => {
    setState((prev) => ({ ...prev, customSaza: value }));
  };

  const handleForgive = () => {
    const formattedDate = new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());

    setState((prev) => ({
      ...prev,
      forgiven: true,
      forgivenAt: formattedDate,
    }));
  };

  const handleResetVerdict = () => {
    setState((prev) => ({
      ...prev,
      forgiven: false,
      forgivenAt: null,
    }));
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#161B22]">
      <TopNav />

      <main>
        <HeroSection />

        <ApologyLetterSection />

        <LuffyZoroSection
          acknowledgedIds={state.acknowledgedPromises}
          onTogglePromise={handleTogglePromise}
          onAcknowledgeAll={handleAcknowledgeAll}
        />

        <NewYearSection />

        <VerdictSection
          selectedSazas={state.selectedSazas}
          customSaza={state.customSaza}
          forgiven={state.forgiven}
          forgivenAt={state.forgivenAt}
          onToggleSaza={handleToggleSaza}
          onCustomSazaChange={handleCustomSazaChange}
          onForgive={handleForgive}
          onResetVerdict={handleResetVerdict}
        />
      </main>

      <footer className="border-t border-[#DDE2EA] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[#545E6E] sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-serif text-sm text-[#161B22]">
              Made sincerely by Rohit for Harshita
            </span>
            <span aria-hidden="true">·</span>
            <span>Hoping to be friends again before 31st December</span>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-[#1E3A68] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#152C52]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
