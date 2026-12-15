"use client";

import { useEffect, useMemo, useState } from "react";

// Where I work from, and my standard working day in that zone.
const HOME_TZ = "Asia/Dhaka";
const HOME_CITY = "Dhaka";
const DAY_START = 9;
const DAY_END = 18;

const ZONES: { tz: string; label: string }[] = [
  { tz: "America/Los_Angeles", label: "San Francisco, Los Angeles" },
  { tz: "America/Denver", label: "Denver" },
  { tz: "America/Chicago", label: "Chicago, Austin" },
  { tz: "America/New_York", label: "New York, Toronto" },
  { tz: "America/Sao_Paulo", label: "São Paulo" },
  { tz: "Europe/London", label: "Dublin, London" },
  { tz: "Europe/Berlin", label: "Berlin, Amsterdam, Paris" },
  { tz: "Europe/Helsinki", label: "Helsinki, Kyiv" },
  { tz: "Asia/Dubai", label: "Dubai" },
  { tz: "Asia/Riyadh", label: "Riyadh" },
  { tz: "Asia/Kolkata", label: "Bengaluru, Mumbai" },
  { tz: "Asia/Dhaka", label: "Dhaka" },
  { tz: "Asia/Singapore", label: "Singapore, Kuala Lumpur" },
  { tz: "Asia/Tokyo", label: "Tokyo, Seoul" },
  { tz: "Australia/Sydney", label: "Sydney, Melbourne" },
  { tz: "Pacific/Auckland", label: "Auckland" },
];

const DEFAULT_TZ = "Europe/London";

/** Minutes the zone is ahead of UTC at `date`. */
function offsetMinutes(tz: string, date: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    })
      .formatToParts(date)
      .map((p) => [p.type, Number(p.value)]),
  );
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
  return Math.round((asUtc - date.getTime()) / 60000 / 15) * 15;
}

type Cell = "none" | "mine" | "yours" | "both";

const inDay = (hour: number) => hour >= DAY_START && hour < DAY_END;

export function HoursOverlap() {
  const [tz, setTz] = useState(DEFAULT_TZ);
  const [now, setNow] = useState<Date | null>(null);

  // Browser-only: the visitor's zone and the live clock (avoids hydration mismatch).
  useEffect(() => {
    const visitor = Intl.DateTimeFormat().resolvedOptions().timeZone;
    /* eslint-disable react-hooks/set-state-in-effect -- reading browser-only values once on mount */
    if (visitor) setTz(visitor);
    setNow(new Date());
    /* eslint-enable react-hooks/set-state-in-effect */
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  const zones = useMemo(
    () => (ZONES.some((z) => z.tz === tz) ? ZONES : [{ tz, label: tz.replace(/_/g, " ") }, ...ZONES]),
    [tz],
  );

  const { cells, shared } = useMemo(() => {
    const at = now ?? new Date(0);
    // Hours to add to the visitor's local hour to get my local hour.
    const diff = (offsetMinutes(HOME_TZ, at) - offsetMinutes(tz, at)) / 60;
    const cells: Cell[] = Array.from({ length: 24 }, (_, hour) => {
      const myHour = (((hour + diff) % 24) + 24) % 24;
      const mine = inDay(Math.floor(myHour));
      const yours = inDay(hour);
      return mine && yours ? "both" : mine ? "mine" : yours ? "yours" : "none";
    });
    return { cells, shared: cells.filter((c) => c === "both").length };
  }, [tz, now]);

  const sameZone = tz === HOME_TZ;
  const summary = sameZone
    ? "We're in the same time zone, so we share a full working day."
    : shared === 0
      ? "Our standard 9–18 days don't overlap, but I'm used to adjusting my hours for partners in other time zones."
      : `On standard 9–18 days we share ${shared} ${shared === 1 ? "hour" : "hours"}. I'm used to adjusting my hours for partners in other time zones.`;

  const homeTime = now
    ? new Intl.DateTimeFormat("en-GB", { timeZone: HOME_TZ, hour: "2-digit", minute: "2-digit" }).format(now)
    : null;

  return (
    <div className="hours-card">
      <h3 className="text-lg font-bold text-white">Check our working-hours overlap</h3>

      <label className="mt-4 block">
        <span className="text-sm text-white/65">Your time zone</span>
        <select value={tz} onChange={(e) => setTz(e.target.value)} className="hours-select mt-2">
          {zones.map((z) => (
            <option key={z.tz} value={z.tz}>
              {z.label}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-4" role="img" aria-label={`24-hour bar in your time zone. ${summary}`}>
        <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-0.5">
          {cells.map((cell, hour) => (
            <span key={hour} className={`hours-cell hours-cell-${cell}`} />
          ))}
        </div>
        <div className="relative mt-1.5 h-4 font-mono text-[0.7rem] text-white/50">
          {[0, 6, 12, 18].map((h) => (
            <span key={h} className="absolute" style={{ left: `${(h / 24) * 100}%` }}>
              {String(h).padStart(2, "0")}:00
            </span>
          ))}
        </div>
      </div>

      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/70">
        <li className="flex items-center gap-1.5">
          <span className="hours-cell-mine h-3 w-3 rounded-[2px]" /> My day ({DAY_START}–{DAY_END}, {HOME_CITY})
        </li>
        <li className="flex items-center gap-1.5">
          <span className="hours-cell-yours h-3 w-3 rounded-[2px]" /> Your day
        </li>
        <li className="flex items-center gap-1.5">
          <span className="hours-cell-both h-3 w-3 rounded-[2px]" /> Both
        </li>
      </ul>

      <p className="mt-5 text-lg font-bold leading-snug text-white" aria-live="polite">
        {summary}
      </p>
      <p className="mt-2 min-h-5 text-sm text-white/60">
        {homeTime && (
          <>
            It&apos;s <span className="font-semibold text-white/85">{homeTime}</span> in {HOME_CITY} right now.
          </>
        )}
      </p>
    </div>
  );
}
