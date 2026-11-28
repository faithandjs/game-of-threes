import { useCallback, useEffect, useState } from "react";
import type { PathKey } from "./paths";

const KEY = "stats";
const HISTORY = 6;

export type Stats = {
  plays: number;
  wins: number;
  playsToday: number;
  lastDay: string | null; // YYYY-MM-DD, local time
  dayStreak: number;
  bestDayStreak: number;
  recent: { deal: PathKey[]; won: boolean }[];
};

const empty: Stats = {
  plays: 0,
  wins: 0,
  playsToday: 0,
  lastDay: null,
  dayStreak: 0,
  bestDayStreak: 0,
  recent: [],
};

const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;

const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

const read = (): Stats => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
};

/** Streak still alive today? (played today or yesterday) */
const normalise = (s: Stats): Stats => {
  if (!s.lastDay) return s;
  const gap = daysBetween(s.lastDay, dayKey());
  return {
    ...s,
    playsToday: gap === 0 ? s.playsToday : 0,
    dayStreak: gap <= 1 ? s.dayStreak : 0,
  };
};

export const useStats = () => {
  const [stats, setStats] = useState<Stats>(empty);

  useEffect(() => {
    setStats(normalise(read()));
  }, []);

  /** Records a deal. Returns true when this play started a new streak day. */
  const record = useCallback((deal: PathKey[], won: boolean) => {
    const prev = normalise(read());
    const today = dayKey();
    const newDay = prev.lastDay !== today;
    const dayStreak = newDay ? prev.dayStreak + 1 : prev.dayStreak;

    const next: Stats = {
      plays: prev.plays + 1,
      wins: prev.wins + (won ? 1 : 0),
      playsToday: prev.playsToday + 1,
      lastDay: today,
      dayStreak,
      bestDayStreak: Math.max(prev.bestDayStreak, dayStreak),
      recent: [{ deal, won }, ...prev.recent].slice(0, HISTORY),
    };
    localStorage.setItem(KEY, JSON.stringify(next));
    setStats(next);
    return newDay && dayStreak > 1;
  }, []);

  return { stats, record };
};
