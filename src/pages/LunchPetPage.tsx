import { useEffect, useMemo, useState } from "react";
import {
  canFeed,
  formatElapsedLunchTime,
  getPetMood,
  HUNGRY_AFTER_MS,
  type PetMood,
  type LunchState
} from "../utils/lunchTime";

const STORAGE_KEY = "daemonpets:lastLunchAt";
const CHECK_INTERVAL_MS = 30_000;

function loadLastLunchAt(): number | null {
  const value = window.localStorage.getItem(STORAGE_KEY);
  if (!value) return null;

  const timestamp = Number(value);
  return Number.isFinite(timestamp) ? timestamp : null;
}

function saveLastLunchAt(timestamp: number) {
  window.localStorage.setItem(STORAGE_KEY, String(timestamp));
}

function PetSprite({ mood }: { mood: PetMood }) {
  const isHungry = mood === "hungry";

  return (
    <svg
      className="h-40 w-40 drop-shadow-[4px_5px_0_rgba(24,24,27,0.95)] transition-transform duration-300"
      viewBox="0 0 160 160"
      role="img"
      aria-label={isHungry ? "Hungry lunch pet" : "Happy lunch pet"}
    >
      <ellipse cx="80" cy="134" rx="46" ry="10" fill="#18181b" opacity="0.12" />
      <path
        d="M43 55 58 25 73 55ZM87 55 103 25 118 55Z"
        fill={isHungry ? "#a7f3d0" : "#ffcf56"}
        stroke="#18181b"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <rect
        x="31"
        y="47"
        width="98"
        height="90"
        rx="32"
        fill={isHungry ? "#bbf7d0" : "#ffd76a"}
        stroke="#18181b"
        strokeWidth="5"
      />
      <circle cx="62" cy="86" r={isHungry ? "5" : "7"} fill="#18181b" />
      <circle cx="98" cy="86" r={isHungry ? "5" : "7"} fill="#18181b" />
      {isHungry ? (
        <>
          <path
            d="M66 113c7-9 21-9 28 0"
            fill="none"
            stroke="#18181b"
            strokeLinecap="round"
            strokeWidth="5"
          />
          <path
            d="M48 75c6-5 14-5 20 0M92 75c6-5 14-5 20 0"
            fill="none"
            stroke="#18181b"
            strokeLinecap="round"
            strokeWidth="4"
          />
        </>
      ) : (
        <>
          <path
            d="M64 106c8 10 24 10 32 0"
            fill="none"
            stroke="#18181b"
            strokeLinecap="round"
            strokeWidth="5"
          />
          <circle cx="48" cy="99" r="7" fill="#ff8a80" opacity="0.8" />
          <circle cx="112" cy="99" r="7" fill="#ff8a80" opacity="0.8" />
        </>
      )}
      <path
        d="M31 106c-16 2-23-8-22-18 9 1 18 7 22 18ZM129 106c16 2 23-8 22-18-9 1-18 7-22 18Z"
        fill={isHungry ? "#86efac" : "#ffb84d"}
        stroke="#18181b"
        strokeLinejoin="round"
        strokeWidth="4"
      />
    </svg>
  );
}

export function LunchPetPage() {
  const [lastLunchAt, setLastLunchAt] = useState<number | null>(() => loadLastLunchAt());
  const [now, setNow] = useState(() => Date.now());
  const [isCelebratingFeed, setIsCelebratingFeed] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(Date.now()), CHECK_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, []);

  const lunchState: LunchState = useMemo(
    () => ({
      lastLunchAt,
      now,
      hungryAfterMs: HUNGRY_AFTER_MS
    }),
    [lastLunchAt, now]
  );

  const mood = getPetMood(lunchState);
  const feedAllowed = canFeed(lastLunchAt, now);

  function handleFeed() {
    if (!feedAllowed) return;

    const timestamp = Date.now();
    saveLastLunchAt(timestamp);
    setLastLunchAt(timestamp);
    setNow(timestamp);
    setIsCelebratingFeed(true);
    window.setTimeout(() => setIsCelebratingFeed(false), 650);
  }

  return (
    <section className="grid gap-6 md:grid-cols-[1fr_0.9fr] md:items-center">
      <div className="py-4">
        <p className="mb-3 text-sm font-bold uppercase tracking-normal text-[#227a57]">
          Lunch Pet
        </p>
        <h1 className="max-w-xl text-4xl font-black leading-tight sm:text-5xl">
          Feed the tiny lunch daemon before it starts dramatically wilting.
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-700">
          Log lunch once, then come back later. After four hours, your pet gets
          hungry and asks for snacks with absolutely no chill.
        </p>
      </div>

      <div className="rounded-lg border-2 border-zinc-950 bg-white p-5 shadow-[8px_8px_0_#18181b]">
        <div className="rounded-md bg-[#dff7e2] p-6 text-center">
          <div className="mx-auto mb-4 grid aspect-square w-44 place-items-center rounded-full border-2 border-zinc-950 bg-white/70 shadow-[5px_5px_0_#18181b]">
            <div
              className={`pet-float transition duration-500 ${
                mood === "hungry" ? "scale-95 opacity-90" : "scale-100 opacity-100"
              } ${isCelebratingFeed ? "pet-fed" : ""}`}
            >
              <PetSprite mood={mood} />
            </div>
          </div>
          <h2 className="text-2xl font-black">
            {mood === "hungry" ? "Hungry daemon" : "Fed and glowing"}
          </h2>
          <p className="mt-2 min-h-14 text-zinc-700">
            {lastLunchAt
              ? `Last lunch was ${formatElapsedLunchTime(lastLunchAt, now)}.`
              : "No lunch logged yet. The daemon is politely suspicious."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleFeed}
          disabled={!feedAllowed}
          className="mt-5 w-full rounded-md border-2 border-zinc-950 bg-[#ff5f57] px-5 py-3 text-base font-black text-white shadow-[4px_4px_0_#18181b] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#18181b] disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-600 disabled:shadow-none disabled:hover:translate-y-0"
        >
          I ate lunch
        </button>

        {!feedAllowed && (
          <p className="mt-3 text-center text-sm font-semibold text-zinc-600">
            Already fed. Try again after one minute.
          </p>
        )}
      </div>
    </section>
  );
}
