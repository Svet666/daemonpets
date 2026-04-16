export const HUNGRY_AFTER_MS = 4 * 60 * 60 * 1000;
export const FEED_DEBOUNCE_MS = 60 * 1000;

export type PetMood = "happy" | "hungry";

export type LunchState = {
  lastLunchAt: number | null;
  now: number;
  hungryAfterMs?: number;
};

export function getPetMood({
  lastLunchAt,
  now,
  hungryAfterMs = HUNGRY_AFTER_MS
}: LunchState): PetMood {
  if (lastLunchAt === null) return "hungry";
  return now - lastLunchAt >= hungryAfterMs ? "hungry" : "happy";
}

export function canFeed(
  lastLunchAt: number | null,
  now: number,
  debounceMs = FEED_DEBOUNCE_MS
) {
  if (lastLunchAt === null) return true;
  return now - lastLunchAt >= debounceMs;
}

export function formatElapsedLunchTime(lastLunchAt: number, now: number) {
  const elapsedMs = Math.max(0, now - lastLunchAt);
  const totalMinutes = Math.floor(elapsedMs / 60_000);

  if (totalMinutes < 1) return "just now";
  if (totalMinutes < 60) return `${totalMinutes} min ago`;

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (minutes === 0) return `${hours} hr ago`;
  return `${hours} hr ${minutes} min ago`;
}
