import { useState, useEffect, useCallback } from "react";
import DecimalClock from "./components/DecimalClock";
import StandardClock from "./components/StandardClock";
import CalendarComparison from "./components/CalendarComparison";
import About from "./components/About";

type View = "clock" | "about";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function App() {
  const [now, setNow] = useState(() => new Date());
  const [view, setView] = useState<View>("clock");

  useEffect(() => {
    let raf: number;
    const tick = () => {
      setNow(new Date());
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const showAbout = useCallback(() => setView("about"), []);
  const showClock = useCallback(() => setView("clock"), []);

  if (view === "about") {
    return (
      <div className="min-h-svh bg-bg">
        <About onClose={showClock} />
      </div>
    );
  }

  return (
    <div className="min-h-svh sm:h-svh bg-bg flex flex-col items-center px-4 sm:overflow-hidden">
      <header className="shrink-0 w-full flex items-center justify-between pt-3 sm:pt-4 pb-2 max-w-2xl mx-auto">
        <a
          href="https://www.linkedin.com/in/samkavnz/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[11px] text-gray-600 hover:text-accent transition-colors font-sans"
        >
          <LinkedInIcon />
          <span>Created by Sam Kavanagh</span>
        </a>
        <button
          onClick={showAbout}
          className="px-3 py-1.5 text-[11px] font-sans font-medium text-accent border border-accent/30 rounded-full hover:bg-accent/10 hover:border-accent/60 transition-all cursor-pointer"
        >
          About this system
        </button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-4 py-8 sm:py-0">
        <DecimalClock now={now} />
        <div className="w-16 h-px bg-border" />
        <StandardClock now={now} />
        <div className="mt-2 text-xs text-accent/50 animate-bounce hidden sm:block">&#8595;</div>
      </div>

      <div className="w-full shrink-0 pb-4">
        <CalendarComparison now={now} />
      </div>
    </div>
  );
}
