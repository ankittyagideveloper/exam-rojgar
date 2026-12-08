import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Flame, ArrowRight } from "lucide-react";
import { useUser } from "@clerk/clerk-react";

// Seconds left until the next local midnight (12 AM)
function secondsToMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((midnight - now) / 1000));
}

function formatTime(total) {
  const h = String(Math.floor(total / 3600)).padStart(2, "0");
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

const css = `
@keyframes offer-shimmer {
  0% { transform: translateX(-150%) skewX(-20deg); }
  60%, 100% { transform: translateX(450%) skewX(-20deg); }
}
@keyframes offer-glow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255, 125, 7, 0.55); }
  50% { box-shadow: 0 0 0 7px rgba(255, 125, 7, 0); }
}
@keyframes offer-nudge {
  0%, 100% { transform: translateX(0); }
  50% { transform: translateX(3px); }
}
@keyframes offer-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}
@keyframes offer-tick {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255, 125, 7, 0.7); }
  50% { box-shadow: 0 0 0 6px rgba(255, 125, 7, 0); }
}
.offer-shimmer { animation: offer-shimmer 3.5s ease-in-out infinite; }
.offer-glow { animation: offer-glow 1.8s ease-in-out infinite; }
.offer-nudge { animation: offer-nudge 1s ease-in-out infinite; }
.offer-blink { animation: offer-blink 1s steps(1, end) infinite; }
.offer-tick { animation: offer-tick 1.4s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .offer-shimmer, .offer-glow, .offer-nudge, .offer-blink, .offer-tick { animation: none; }
}
`;

export default function OfferBanner() {
  const [secondsLeft, setSecondsLeft] = useState(secondsToMidnight);
  const { isLoaded, user } = useUser();
  const roles = user?.publicMetadata?.roles;
  const isPaid = isLoaded && (roles?.includes("premium") || roles?.includes("test-series"));

  useEffect(() => {
    const id = setInterval(() => setSecondsLeft(secondsToMidnight()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    // mt-[68px] clears the fixed 60px mobile header (visible below lg)
    <div className="mx-3 mb-2 mt-[68px] md:mx-0 lg:mt-0">
      <style>{css}</style>
      <Link
        to={isPaid ? "/online-test-series/rrb/rrb-ntpc" : "/target-series#program"}
        aria-label={
          isPaid
            ? "Go to test series"
            : "Get all tests and quizzes for just 49 rupees"
        }
        className="group relative flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#0f5f9c] via-[#1272ba] to-[#0ea5e9] px-3 py-2 shadow-md shadow-[#1272ba]/25 ring-1 ring-[#FF7D07]/50 transition-transform duration-200 active:scale-[0.98] sm:px-4"
      >
        {/* glow + shimmer */}
        <div className="pointer-events-none absolute -left-6 -top-8 h-20 w-20 rounded-full bg-[#FF7D07]/25 blur-2xl" />
        <div className="offer-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        {/* badge icon */}
        <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#FF7D07] text-white shadow">
          <Flame className="h-4 w-4" />
        </span>

        {/* text */}
        <div className="relative min-w-0 flex-1 leading-tight">
          <p className="truncate text-[13px] font-extrabold text-white sm:text-base">
            All Tests &amp; Quizzes
          </p>
          {!isPaid && (
            <div className="mt-1 flex items-center gap-1.5">
              <span
                className="offer-tick inline-flex items-center gap-1 rounded-md bg-[#FF7D07] px-2 py-0.5 font-mono text-base font-black tabular-nums leading-tight text-white shadow sm:text-lg"
                aria-label={`Offer ends in ${formatTime(secondsLeft)}`}
              >
                {formatTime(secondsLeft)
                  .split(":")
                  .map((part, i) => (
                    <span key={i} className="inline-flex items-center gap-1">
                      {i > 0 && <span className="offer-blink">:</span>}
                      {part}
                    </span>
                  ))}
              </span>
              <span className="hidden text-[10px] font-bold uppercase tracking-wider text-[#FFD9B0] min-[400px]:inline sm:text-xs">
                left
              </span>
            </div>
          )}
        </div>

        {/* price + cta */}
        <div className="relative flex shrink-0 items-center gap-2">
          {!isPaid && (
            <span className="offer-glow rounded-lg bg-white px-2.5 py-1 text-lg font-black leading-none text-[#1272ba] sm:text-xl">
              ₹49
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#FF7D07] px-3 py-1.5 text-xs font-extrabold text-white shadow transition group-hover:bg-[#e86f00] sm:text-sm">
            <span className={isPaid ? "" : "hidden sm:inline"}>
              {isPaid ? "Go to Test Series" : "Grab"}
            </span>
            <ArrowRight className="offer-nudge h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </div>
  );
}
