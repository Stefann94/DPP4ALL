// "Today" for date-dependent text on prerendered pages (e.g. "peste 84 de zile").
// The static HTML is generated on the build day, so the first browser render must use that same day
// (otherwise hydration doesn't match); right after hydration the hook switches to the visitor's real date.
import { useEffect, useState } from 'react';
import { daysUntil } from './format';

declare const __BUILD_DATE__: string; // injected by vite.config.ts (define)

const isoDay = (d = new Date()) => d.toISOString().slice(0, 10);
export const BUILD_DATE: string = typeof __BUILD_DATE__ === 'string' ? __BUILD_DATE__ : isoDay();

/** YYYY-MM-DD: the build day during prerender/hydration, then the real current day. */
export function useToday(): string {
  const [day, setDay] = useState(BUILD_DATE);
  useEffect(() => setDay(isoDay()), []);
  return day;
}

/** Whole days from `today` (YYYY-MM-DD) until `iso`. */
export const daysFrom = (today: string, iso: string) => daysUntil(iso, new Date(today).getTime());
