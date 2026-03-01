export default function BreakingNewsBar() {
  return (
    <div
      className="w-full z-50 sticky top-0"
      style={{
        background: 'linear-gradient(90deg, oklch(0.48 0.22 27), oklch(0.55 0.22 27), oklch(0.48 0.22 27))',
      }}
      role="banner"
      aria-label="Breaking News"
    >
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex items-center gap-3">
        <span className="flex-shrink-0 font-bold text-white text-sm bg-white/20 px-2 py-0.5 rounded uppercase tracking-wide">
          🔴 LIVE
        </span>
        <div className="overflow-hidden flex-1">
          <p className="text-white font-bold text-sm md:text-base animate-pulse-urgent">
            <span className="blink-fire inline-block mr-1">🔥</span>
            {' '}AIIMS NORCET 10th Nursing Officer{' '}
            <span className="bg-white/20 px-1.5 py-0.5 rounded font-black">2551 Vacancy</span>
            {' '}2026 –{' '}
            <a
              href="https://aiimsexams.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:no-underline font-black"
            >
              Apply Now!
            </a>
            {' '}⏰ Last Date: 16 March 2026
          </p>
        </div>
        <a
          href="https://aiimsexams.ac.in"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 bg-white text-urgent font-black text-xs px-3 py-1.5 rounded-md hover:bg-orange-50 transition-colors hidden sm:block"
        >
          APPLY NOW →
        </a>
      </div>
    </div>
  );
}
