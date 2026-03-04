interface Props {
  onClose: () => void;
}

function ConversionDiagram() {
  return (
    <div className="my-6 rounded-xl border border-accent/20 bg-accent/5 p-5 sm:p-6">
      <h3 className="text-sm font-sans font-semibold text-accent tracking-wide uppercase mb-4 text-center">
        One Day
      </h3>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-bg/60 rounded-lg p-3">
          <div className="font-mono text-2xl sm:text-3xl text-white font-light">10</div>
          <div className="text-[11px] text-gray-400 mt-1 font-sans">hours</div>
        </div>
        <div className="bg-bg/60 rounded-lg p-3">
          <div className="font-mono text-2xl sm:text-3xl text-white font-light">100</div>
          <div className="text-[11px] text-gray-400 mt-1 font-sans">min / hour</div>
        </div>
        <div className="bg-bg/60 rounded-lg p-3">
          <div className="font-mono text-2xl sm:text-3xl text-white font-light">100</div>
          <div className="text-[11px] text-gray-400 mt-1 font-sans">sec / min</div>
        </div>
      </div>
      <div className="mt-4 text-center">
        <span className="font-mono text-lg text-accent">= 100,000</span>
        <span className="text-sm text-gray-400 font-sans ml-1.5">decimal seconds per day</span>
      </div>

      <div className="mt-5 pt-4 border-t border-accent/10">
        <h3 className="text-sm font-sans font-semibold text-accent tracking-wide uppercase mb-3 text-center">
          Conversions
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="bg-bg/60 rounded-lg px-3 py-2 flex justify-between">
            <span className="text-gray-500">1 dec. second</span>
            <span className="text-white">0.864s</span>
          </div>
          <div className="bg-bg/60 rounded-lg px-3 py-2 flex justify-between">
            <span className="text-gray-500">1 dec. minute</span>
            <span className="text-white">1m 26.4s</span>
          </div>
          <div className="bg-bg/60 rounded-lg px-3 py-2 flex justify-between">
            <span className="text-gray-500">1 dec. hour</span>
            <span className="text-white">2h 24m</span>
          </div>
          <div className="bg-bg/60 rounded-lg px-3 py-2 flex justify-between">
            <span className="text-gray-500">1 d&eacute;cime</span>
            <span className="text-white">14m 24s</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarDiagram() {
  return (
    <div className="my-6 rounded-xl border border-accent/20 bg-accent/5 p-5 sm:p-6">
      <h3 className="text-sm font-sans font-semibold text-accent tracking-wide uppercase mb-4 text-center">
        One Year
      </h3>
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <div className="bg-bg/60 rounded-lg p-3 text-center min-w-[70px]">
          <div className="font-mono text-2xl sm:text-3xl text-white font-light">10</div>
          <div className="text-[11px] text-gray-400 mt-1 font-sans">months</div>
        </div>
        <span className="text-accent text-xl">&times;</span>
        <div className="bg-bg/60 rounded-lg p-3 text-center min-w-[70px]">
          <div className="font-mono text-2xl sm:text-3xl text-white font-light">36</div>
          <div className="text-[11px] text-gray-400 mt-1 font-sans">days each</div>
        </div>
        <span className="text-accent text-xl">+</span>
        <div className="bg-bg/60 rounded-lg p-3 text-center min-w-[70px]">
          <div className="font-mono text-2xl sm:text-3xl text-white font-light">5</div>
          <div className="text-[11px] text-gray-400 mt-1 font-sans">extra days</div>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-gray-500 font-sans">
        Leap years get a 6th intercalary day &middot; Same leap rules as Gregorian
      </p>
    </div>
  );
}

function HistoryCard({
  period,
  title,
  children,
}: {
  period: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 mb-4">
      <div className="flex items-baseline gap-3 mb-2">
        <span className="text-[10px] font-mono text-accent bg-accent/10 px-2 py-0.5 rounded-full shrink-0">
          {period}
        </span>
        <h3 className="text-base font-semibold text-white font-sans">{title}</h3>
      </div>
      <div className="text-sm text-gray-400 font-sans leading-relaxed">
        {children}
      </div>
    </div>
  );
}

function PersonBadge({ name }: { name: string }) {
  return (
    <strong className="text-accent font-medium">{name}</strong>
  );
}

export default function About({ onClose }: Props) {
  return (
    <div className="max-w-2xl mx-auto px-5 py-8 sm:py-12 font-sans text-gray-300 leading-relaxed">
      <button
        onClick={onClose}
        className="mb-6 px-3 py-1.5 text-sm text-accent border border-accent/30 rounded-full hover:bg-accent/10 hover:border-accent/60 transition-all cursor-pointer"
      >
        &larr; Back to clock
      </button>

      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
        About <span className="text-accent">Decimal Time</span>
      </h1>
      <p className="text-sm text-gray-500 mb-8">
        A base-10 time system &mdash; no more 60s and 24s.
      </p>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block"></span>
          How the time works
        </h2>
        <p className="mb-3 text-sm">
          The day is divided into <strong className="text-white">10 decimal hours</strong>,
          each containing <strong className="text-white">100 decimal minutes</strong>, each
          containing <strong className="text-white">100 decimal seconds</strong>.
          No time zones &mdash; one universal time for everyone, anchored to UTC midnight.
        </p>
        <p className="mb-1 text-sm">
          Because everything is base-10, conversions are trivial: <span className="font-mono text-accent">4:27:53</span> is
          also <span className="font-mono text-white">4.2753</span> decimal hours,
          or <span className="font-mono text-white">427.53</span> minutes,
          or <span className="font-mono text-white">42,753</span> seconds.
        </p>
        <ConversionDiagram />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block"></span>
          How the calendar works
        </h2>
        <p className="mb-1 text-sm">
          The year keeps its astronomical length (~365.25 days) but is restructured
          into clean decimal divisions.
        </p>
        <CalendarDiagram />
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block"></span>
          A brief history
        </h2>

        <HistoryCard period="~1000 BC" title="Ancient China">
          <p>
            Decimal time appeared in China long before Europe. The day was divided
            into 10 <em>sh&iacute;</em> of 100 <em>k&egrave;</em> each. In 1280,
            the <em>Shoushi</em> calendar created a fully decimal hierarchy:
            100 <em>k&egrave;</em>, each of 100 <em>f&emacr;n</em>, each of
            100 <em>mi&abreve;o</em>. This system lasted until 1645.
          </p>
        </HistoryCard>

        <HistoryCard period="1754" title="d'Alembert's Vision">
          <p>
            <PersonBadge name="Jean le Rond d'Alembert" /> wrote in
            the <em>Encyclop&eacute;die</em> that it would be &ldquo;very
            desirable that all divisions &hellip; of the day, the hour, etc.
            would be from tens into tens.&rdquo;
          </p>
        </HistoryCard>

        <HistoryCard period="1793–1800" title="The French Revolution">
          <p className="mb-2">
            The most famous implementation. On 5 October 1793, the National
            Convention decreed decimal time as part of the Republican Calendar.
          </p>
          <p className="mb-2">
            <PersonBadge name="Jean-Charles de Borda" /> formally proposed
            the system. <PersonBadge name="Joseph-Louis Lagrange" /> advocated
            for decidays and centidays. <PersonBadge name="Pierre-Simon Laplace" /> had
            a decimal watch custom-made and used decimal fractional days throughout
            his <em>Trait&eacute; de M&eacute;canique C&eacute;leste</em>.
          </p>
          <p>
            Despite beautiful dual-face clocks being produced, mandatory use was
            suspended in April 1795. Some cities &mdash; Marseille,
            Toulouse &mdash; continued using it for years afterward.
          </p>
        </HistoryCard>

        <HistoryCard period="1998" title="Swatch Internet Time">
          <p>
            Swiss watchmaker Swatch introduced &ldquo;.beats&rdquo; &mdash;
            dividing the day into 1,000 units (each 86.4 seconds), with no
            time zones and the zero point at midnight in Biel, Switzerland.
          </p>
        </HistoryCard>
      </section>

      <section className="mb-6">
        <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block"></span>
          Learn more
        </h2>
        <a
          href="https://en.wikipedia.org/wiki/Decimal_time"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-accent border border-accent/30 rounded-lg hover:bg-accent/10 hover:border-accent/60 transition-all"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Decimal time on Wikipedia
        </a>
      </section>
    </div>
  );
}
