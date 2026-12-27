/**
 * The figures in the homepage's dashboard picture (AppMock), worked out from
 * the date: visitors per day (a steady rise with a weekly rhythm, quieter at
 * the weekend) and per hour (busiest in the afternoon), and response times
 * that come down slowly. The same day always gives the same figures, so the
 * 7-day view is the last week of the 30-day view, and each period's totals
 * and changes add up. AppMock draws them at build time and again in the
 * browser, with the visitor's own date. All made up, for the demo.
 */
export type Period = 'd30' | 'd7' | 'h24';
export const PERIODS: Period[] = ['d30', 'd7', 'h24'];

const DAY = 864e5;
const HOUR = 36e5;

/** A number between -1 and 1 that is always the same for the same n. */
function noise(n: number): number {
  let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  x ^= x >>> 16;
  return ((x >>> 0) / 4294967295) * 2 - 1;
}

// Sunday first, as Date.getDay().
const WEEK = [0.78, 1.06, 1.08, 1.06, 1.03, 0.95, 0.81];

function dayStart(t: number): number {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Visitors on the day that starts at t; today is the day that starts at today. */
function dayVisitors(t: number, today: number): number {
  const ago = Math.round((today - t) / DAY);
  const n = Math.round(t / DAY);
  return Math.round((1880 - ago * 7) * WEEK[new Date(t).getDay()] * (1 + noise(n) * 0.03));
}

/** Visitors in the hour that starts at t. */
function hourVisitors(t: number, today: number): number {
  const h = new Date(t).getHours();
  const shape = 1 + 0.7 * Math.cos(((h - 14) / 24) * 2 * Math.PI);
  return Math.max(4, Math.round((dayVisitors(dayStart(t), today) / 24) * shape * (1 + noise(Math.round(t / HOUR)) * 0.06)));
}

/** The average response time on a day, in ms: a little faster each day. */
function dayResponse(t: number, today: number): number {
  const ago = Math.round((today - t) / DAY);
  return Math.round(171 + ago * 0.8 + noise(Math.round(t / DAY) + 7) * 5);
}

/** The average response time in an hour, a little slower when it's busy. */
function hourResponse(t: number, today: number): number {
  const h = new Date(t).getHours();
  return Math.round(dayResponse(dayStart(t), today) - 4 + 8 * Math.max(0, Math.cos(((h - 14) / 24) * 2 * Math.PI)) + noise(Math.round(t / HOUR) + 3) * 3);
}

/** A round top for the chart, with a gridline at half of it. */
function niceMax(v: number): number {
  const p = 10 ** Math.floor(Math.log10(v * 1.08));
  return [1, 2, 3, 4, 5, 6, 8, 10].map((m) => m * p).find((top) => top >= v * 1.08) ?? 10 * p;
}

export interface PeriodData {
  unit: 'day' | 'hour';
  /** The start of each point: the last is the day or hour before the current one. */
  times: number[];
  /** Visitors per point. */
  pts: number[];
  /** The current day or hour, which joins the chart live. */
  next: { t: number; v: number; r: number };
  /** Response times per point, in ms; the bars show the last seven. */
  resp: number[];
  yMax: number;
  visitors: number;
  visitorsDelta: number;
  response: number;
  responseDelta: number;
  uptime: number;
  uptimeDelta: number;
}

const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);
const avg = (a: number[]) => sum(a) / a.length;

export function periodData(period: Period, now = Date.now()): PeriodData {
  const today = dayStart(now);
  const hourly = period === 'h24';
  const n = period === 'd30' ? 30 : period === 'd7' ? 7 : 24;
  const step = hourly ? HOUR : DAY;
  const cur = hourly ? Math.floor(now / HOUR) * HOUR : today;
  const vis = (t: number) => (hourly ? hourVisitors(t, today) : dayVisitors(t, today));
  const res = (t: number) => (hourly ? hourResponse(t, today) : dayResponse(t, today));
  const span = (end: number) => Array.from({ length: n }, (_, i) => end - (n - i) * step);
  const times = span(cur);
  const before = span(cur - n * step);
  const pts = times.map(vis);
  const resp = times.map(res);
  const prevVisitors = sum(before.map(vis));
  const visitors = sum(pts);
  const next = { t: cur, v: Math.max(vis(cur), pts[0] + 3), r: res(cur) };
  const uptime = { d30: [99.98, 0.02], d7: [99.97, 0.01], h24: [99.99, 0.01] }[period];
  return {
    unit: hourly ? 'hour' : 'day',
    times,
    pts,
    next,
    resp,
    yMax: niceMax(Math.max(...pts, next.v)),
    visitors,
    visitorsDelta: Math.round(((visitors - prevVisitors) / prevVisitors) * 1000) / 10,
    response: Math.round(avg(resp)),
    responseDelta: Math.round(avg(resp) - avg(before.map(res))),
    uptime: uptime[0],
    uptimeDelta: uptime[1],
  };
}

/** Labels for the chart, the bars and the tooltip, in the page's language. */
export function labels(locale: string) {
  const day = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' });
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'short' });
  const full = new Intl.DateTimeFormat(locale, { weekday: 'short', day: 'numeric', month: 'short' });
  // An hour as short as the language writes it: 6 PM, or 18:00.
  const h12 = new Intl.DateTimeFormat(locale, { hour: 'numeric' }).resolvedOptions().hour12;
  const hour = new Intl.DateTimeFormat(locale, h12 ? { hour: 'numeric' } : { hour: '2-digit', minute: '2-digit' });
  const num = new Intl.NumberFormat(locale);
  const compact = new Intl.NumberFormat(locale, { notation: 'compact' });
  const two = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const one = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const signed = (v: number, f: Intl.NumberFormat) => (v < 0 ? '−' : '+') + f.format(Math.abs(v));
  return {
    num: (v: number) => num.format(v),
    compact: (v: number) => compact.format(v),
    uptime: (v: number) => two.format(v) + '%',
    signed,
    one,
    two,
    /** Under the chart: five dates for 30 days, each day for 7, every six hours for 24. */
    ticks(d: PeriodData): { i: number; text: string }[] {
      const out: { i: number; text: string }[] = [];
      d.times.forEach((t, i) => {
        if (d.unit === 'hour') {
          if (new Date(t).getHours() % 6 === 0) out.push({ i, text: hour.format(t) });
        } else if (d.times.length <= 7) out.push({ i, text: weekday.format(t) });
        else if ((d.times.length - 1 - i) % 7 === 0) out.push({ i, text: day.format(t) });
      });
      return out;
    },
    bar: (t: number, unit: 'day' | 'hour') => (unit === 'hour' ? hour.format(t) : weekday.format(t)),
    point: (t: number, unit: 'day' | 'hour') => (unit === 'hour' ? `${weekday.format(t)} ${hour.format(t)}` : full.format(t)),
  };
}

/** The twelve places the sites are checked from: how much slower than Frankfurt each is. */
export const REGION_FACTORS = [1, 1.04, 1.02, 1.05, 1.22, 1.3, 1.48, 1.55, 1.5, 1.62, 1.44, 1.24];
