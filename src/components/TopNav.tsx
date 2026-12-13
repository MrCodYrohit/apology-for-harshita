import { useEffect, useState } from 'react';

export function TopNav() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDE2EA] bg-[#F7F8FA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-5 sm:h-16 sm:px-8">
        <a
          href="#top"
          className="font-serif text-lg font-medium tracking-tight text-[#161B22] whitespace-nowrap shrink-0"
        >
          For Harshita
        </a>

        <nav
          aria-label="Letter sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#545E6E]"
        >
          <a
            href="#letter"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#161B22]"
          >
            The Letter
          </a>
          <a
            href="#kindness"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#161B22]"
          >
            Kindness
          </a>
          <a
            href="#luffy-zoro"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#161B22]"
          >
            Luffy &amp; Zoro
          </a>
          <a
            href="#new-year"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#161B22]"
          >
            New Year
          </a>
        </nav>

        <a
          href="#verdict"
          className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#1E3A68] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#152C52] sm:text-sm"
        >
          Pick a Saza
        </a>
      </div>

      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[#1E3A68] transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
