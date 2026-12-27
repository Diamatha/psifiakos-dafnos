import {
  BLOG_URL,
  BlogPost,
  FALLBACK_POSTS,
  NEWSPAPER_ARCHIVE_SCRIPT_URL,
  NEWSPAPER_ISSUES,
  NewspaperIssue,
  VILLAGE_CENTER,
} from '../data/villageData';

export interface LiveWeather {
  temp: number;
  wind: number;
  code: number;
  labelEl: string;
  labelEn: string;
  icon: string;
  daily: { day: string; min: number; max: number; icon: string }[];
}

function weatherCodeInfo(code: number): { el: string; en: string; icon: string } {
  if (code === 0) return { el: 'Αίθριος', en: 'Clear sky', icon: '☀️' };
  if (code <= 2) return { el: 'Λίγες νεφώσεις', en: 'Partly cloudy', icon: '⛅' };
  if (code === 3) return { el: 'Συννεφιά', en: 'Overcast', icon: '☁️' };
  if (code === 45 || code === 48) return { el: 'Ομίχλη', en: 'Fog', icon: '🌫️' };
  if (code >= 51 && code <= 67) return { el: 'Βροχή', en: 'Rain', icon: '🌧️' };
  if (code >= 71 && code <= 77) return { el: 'Χιονόπτωση', en: 'Snowfall', icon: '❄️' };
  if (code >= 80 && code <= 82) return { el: 'Μπόρες', en: 'Showers', icon: '🌦️' };
  if (code >= 95) return { el: 'Καταιγίδα', en: 'Thunderstorm', icon: '⛈️' };
  return { el: 'Μεταβλητός', en: 'Variable', icon: '🌤️' };
}

const GREEK_DAYS = ['Κυρ', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ'];

export async function fetchDafnosWeather(): Promise<LiveWeather | null> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${VILLAGE_CENTER.lat}&longitude=${VILLAGE_CENTER.lng}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FAthens&forecast_days=5`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    const cur = data.current;
    const info = weatherCodeInfo(cur.weather_code);
    const daily = (data.daily?.time || []).slice(0, 5).map((iso: string, i: number) => {
      const d = new Date(iso + 'T12:00:00');
      const dInfo = weatherCodeInfo(data.daily.weather_code[i]);
      return {
        day: GREEK_DAYS[d.getDay()],
        min: Math.round(data.daily.temperature_2m_min[i]),
        max: Math.round(data.daily.temperature_2m_max[i]),
        icon: dInfo.icon,
      };
    });
    return {
      temp: Math.round(cur.temperature_2m),
      wind: Math.round(cur.wind_speed_10m),
      code: cur.weather_code,
      labelEl: info.el,
      labelEn: info.en,
      icon: info.icon,
      daily,
    };
  } catch {
    return null;
  }
}

function stripHtml(html: string): string {
  const clean = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.includes('Το PDF προβάλλεται μέσω Google Drive') || clean.includes('Ενεργοποιήστε το εξω')) {
    return 'Ψηφιακή έκδοση της εφημερίδας «Ο Δάφνος». Ανοίξτε την ανάρτηση ή την ενότητα Εφημερίδα για προβολή και λήψη PDF.';
  }
  return clean.slice(0, 240) + (clean.length > 240 ? '…' : '');
}

function extractDriveIds(rawHtml: string): string[] {
  const ids = new Set<string>();
  const re = /drive\.google\.com\/(?:file\/d\/|uc\?[^"']*id=)([A-Za-z0-9_-]{15,})/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(rawHtml)) !== null) {
    ids.add(m[1]);
  }
  return Array.from(ids);
}

function upgradeBloggerImgUrl(src: string): string {
  return src
    .replace(/^http:\/\//i, 'https://')
    .replace(/\/(s\d+(-c)?|w\d+-h\d+)\//, '/s1200/');
}

const ALLOWED_TAGS = new Set([
  'P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'UL', 'OL', 'LI',
  'H2', 'H3', 'H4', 'BLOCKQUOTE', 'A', 'IMG', 'DIV', 'SPAN', 'HR',
]);

function sanitizeBloggerHtml(rawHtml: string): string {
  if (!rawHtml || typeof DOMParser === 'undefined') return '';
  try {
    const doc = new DOMParser().parseFromString(rawHtml, 'text/html');

    // Remove scripts, styles, iframes, buttons, and Blogger GDPR consent placeholders
    doc.querySelectorAll('script, style, noscript, iframe, button, .dafnos-external-placeholder').forEach((el) => el.remove());

    const walk = (node: Node): Node | null => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent || '';
        if (text.includes('Το PDF προβάλλεται μέσω Google Drive') || text.includes('Ενεργοποιήστε το εξω')) {
          return null;
        }
        return doc.createTextNode(text);
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return null;

      const el = node as Element;
      const tag = el.tagName.toUpperCase();

      if (!ALLOWED_TAGS.has(tag)) {
        const frag = doc.createDocumentFragment();
        Array.from(el.childNodes).forEach((child) => {
          const cleanChild = walk(child);
          if (cleanChild) frag.appendChild(cleanChild);
        });
        return frag;
      }

      const cleanEl = doc.createElement(tag.toLowerCase());

      if (tag === 'A') {
        const href = (el.getAttribute('href') || '').trim();
        if (/^(https?:|mailto:|tel:)/i.test(href)) {
          cleanEl.setAttribute('href', href.replace(/^http:\/\//i, 'https://'));
          cleanEl.setAttribute('target', '_blank');
          cleanEl.setAttribute('rel', 'noopener noreferrer');
        }
      } else if (tag === 'IMG') {
        const src = (el.getAttribute('src') || '').trim();
        if (!src || !/^https?:\/\//i.test(src)) return null;
        cleanEl.setAttribute('src', upgradeBloggerImgUrl(src));
        cleanEl.setAttribute('alt', el.getAttribute('alt') || 'Ένωση Δαφναίων Δωρίδας 1935');
        cleanEl.setAttribute('loading', 'lazy');
        return cleanEl;
      }

      Array.from(el.childNodes).forEach((child) => {
        const cleanChild = walk(child);
        if (cleanChild) cleanEl.appendChild(cleanChild);
      });

      // Avoid empty wrapper blocks with no text and no media
      if ((tag === 'P' || tag === 'DIV' || tag === 'SPAN') && !cleanEl.textContent?.trim() && !cleanEl.querySelector('img, br')) {
        return null;
      }

      return cleanEl;
    };

    const container = doc.createElement('div');
    Array.from(doc.body.childNodes).forEach((child) => {
      const clean = walk(child);
      if (clean) container.appendChild(clean);
    });
    return container.innerHTML;
  } catch {
    return '';
  }
}

/**
 * Live JSONP sync directly from enosidafnou.blogspot.com (works cross-origin with zero server!)
 */
export function fetchLiveBloggerPosts(): Promise<BlogPost[]> {
  return new Promise((resolve) => {
    const cbName = '__dafnosBloggerCb_' + Date.now();
    const timer = window.setTimeout(() => {
      cleanup();
      resolve(FALLBACK_POSTS);
    }, 6000);

    const script = document.createElement('script');
    function cleanup() {
      window.clearTimeout(timer);
      delete (window as unknown as Record<string, unknown>)[cbName];
      script.remove();
    }

    (window as unknown as Record<string, unknown>)[cbName] = (json: { feed?: { entry?: Array<Record<string, unknown>> } }) => {
      cleanup();
      try {
        const entries = json?.feed?.entry || [];
        if (!entries.length) {
          resolve(FALLBACK_POSTS);
          return;
        }
        const parsed: BlogPost[] = entries.map((e, idx) => {
          const rawTitle = ((e.title as { $t?: string })?.$t || '').trim();
          const published = ((e.published as { $t?: string })?.$t || '').slice(0, 10);
          const links = (e.link as Array<{ rel: string; href: string }>) || [];
          const altLink = links.find((l) => l.rel === 'alternate')?.href || BLOG_URL;
          const bodyHtml = ((e.content as { $t?: string })?.$t || (e.summary as { $t?: string })?.$t || '');
          const thumb = ((e['media$thumbnail'] as { url?: string })?.url || '').replace(/\/s\d+(-c)?\//, '/s1200/');
          const imgMatch = bodyHtml.match(/<img[^>]+src=["']([^"']+)["']/i);
          const image = thumb ? upgradeBloggerImgUrl(thumb) : imgMatch ? upgradeBloggerImgUrl(imgMatch[1]) : '';
          const summary = stripHtml(bodyHtml);
          const cleanHtml = sanitizeBloggerHtml(bodyHtml);
          const drivePdfIds = extractDriveIds(bodyHtml);
          return {
            id: ((e.id as { $t?: string })?.$t || `live-${idx}`),
            title: rawTitle || 'Ανακοίνωση Ένωσης Δαφναίων Δωρίδας 1935',
            date: published,
            url: altLink.replace(/^http:\/\//, 'https://'),
            image,
            summary: summary || 'Ανοίξτε την ανακοίνωση για προβολή.',
            contentHtml: cleanHtml,
            drivePdfIds,
          };
        });
        resolve(parsed);
      } catch {
        resolve(FALLBACK_POSTS);
      }
    };

    script.src = `${BLOG_URL}/feeds/posts/default?alt=json-in-script&max-results=20&callback=${cbName}`;
    script.async = true;
    script.onerror = () => {
      cleanup();
      resolve(FALLBACK_POSTS);
    };
    document.body.appendChild(script);
  });
}

/**
 * Live sync of newspaper archive directly from the association's Google Drive Apps Script.
 * Falls back to NEWSPAPER_ISSUES if offline or unreachable.
 */
export async function fetchLiveNewspaperIssues(): Promise<NewspaperIssue[]> {
  try {
    const res = await fetch(NEWSPAPER_ARCHIVE_SCRIPT_URL, { cache: 'no-store' });
    if (!res.ok) return NEWSPAPER_ISSUES;
    const data = await res.json();
    const items = Array.isArray(data?.items) ? data.items : [];
    if (!items.length) return NEWSPAPER_ISSUES;

    const byId = new Map<string, NewspaperIssue>();
    for (const seed of NEWSPAPER_ISSUES) {
      byId.set(seed.driveId, seed);
    }

    for (const item of items) {
      const driveId = String(item?.id || '').trim();
      const num = Number(item?.issue);
      if (!driveId || !Number.isFinite(num) || num <= 0) continue;
      const existing = byId.get(driveId);
      const years = Array.isArray(item?.years) && item.years.length ? item.years.join('-') : existing?.year;
      byId.set(driveId, {
        num,
        title: String(item?.title || existing?.title || `Ο Δάφνος · Τεύχος ${num}`),
        period: String(item?.period || existing?.period || '') || undefined,
        year: years,
        driveId,
      });
    }

    return Array.from(byId.values()).sort((a, b) => b.num - a.num);
  } catch {
    return NEWSPAPER_ISSUES;
  }
}

export function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatGreekDate(iso: string, _lang: 'el' | 'en' = 'el'): string {
  if (!iso) return '';
  const d = new Date(iso + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('el-GR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export interface ExtractedAnnouncementEvent {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour?: number;
  minute?: number;
  isoDate: string; // YYYY-MM-DD
  label: string;
}

const GREEK_MONTHS: Record<string, number> = {
  ιανουαριου: 1,
  ιανουαριος: 1,
  γεναρη: 1,
  φεβρουαριου: 2,
  φεβρουαριος: 2,
  φλεβαρη: 2,
  μαρτιου: 3,
  μαρτιος: 3,
  μαρτη: 3,
  απριλιου: 4,
  απριλιος: 4,
  απριλη: 4,
  μαιου: 5,
  μαιος: 5,
  μαη: 5,
  ιουνιου: 6,
  ιουνιος: 6,
  ιουλιου: 7,
  ιουλιος: 7,
  αυγουστου: 8,
  αυγουστος: 8,
  σεπτεμβριου: 9,
  σεπτεμβριος: 9,
  οκτωβριου: 10,
  οκτωβριος: 10,
  νοεμβριου: 11,
  νοεμβριος: 11,
  δεκεμβριου: 12,
  δεκεμβριος: 12,
};

function stripGreekAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function htmlToPlainText(html?: string): string {
  if (!html) return '';
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractAnnouncementEvent(post: BlogPost): ExtractedAnnouncementEvent | null {
  const combined = `${post.title}\n${htmlToPlainText(post.contentHtml)}\n${post.summary}`;
  const normalized = stripGreekAccents(combined);

  const pubParts = (post.date || '').split('-').map(Number);
  const fallbackYear =
    pubParts.length === 3 && pubParts[0] >= 2000 ? pubParts[0] : new Date().getFullYear();
  const fallbackMonth = pubParts.length === 3 && pubParts[1] >= 1 ? pubParts[1] : 1;
  const fallbackDay = pubParts.length === 3 && pubParts[2] >= 1 ? pubParts[2] : 1;

  let year: number | null = null;
  let month: number | null = null;
  let day: number | null = null;

  // 1) Greek text date: e.g. "15 Αυγούστου 2026" or "23 Απριλίου" or "Κυριακή 8 Φεβρουαρίου 2026"
  const monthNamesPattern = Object.keys(GREEK_MONTHS).join('|');
  const textDateRe = new RegExp(
    `(?<![0-9])([0-3]?\\d)(?:η|ης)?\\s+(${monthNamesPattern})(?![α-ω])(?:\\s*,?\\s*(20\\d{2}))?`
  );
  const textMatch = normalized.match(textDateRe);
  if (textMatch) {
    const d = Number(textMatch[1]);
    const m = GREEK_MONTHS[textMatch[2]];
    const y = textMatch[3] ? Number(textMatch[3]) : null;
    if (d >= 1 && d <= 31 && m >= 1 && m <= 12) {
      day = d;
      month = m;
      year = y;
    }
  }

  // 2) Numeric date: e.g. "15/08/2026", "23.4.2026", "10-05-2026"
  if (day === null || month === null) {
    const numRe = /(?<![0-9])([0-3]?\d)[/.-]([01]?\d)[/.-](20\d{2})(?![0-9])/;
    const numMatch = normalized.match(numRe);
    if (numMatch) {
      const d = Number(numMatch[1]);
      const m = Number(numMatch[2]);
      const y = Number(numMatch[3]);
      if (d >= 1 && d <= 31 && m >= 1 && m <= 12) {
        day = d;
        month = m;
        year = y;
      }
    }
  }

  if (day === null || month === null) return null;

  if (year === null) {
    year =
      month < fallbackMonth || (month === fallbackMonth && day < fallbackDay - 7)
        ? fallbackYear + 1
        : fallbackYear;
  }

  // Optional time extraction: e.g. "στις 11:30", "ώρα 19:00", "20:30"
  let hour: number | undefined;
  let minute: number | undefined;
  const timeMatch =
    normalized.match(/(?:ωρα|στις|απο)\s*([0-2]?\d)[:.]([0-5]\d)(?![0-9])/) ||
    normalized.match(/(?<![0-9])([01]\d|2[0-3]):([0-5]\d)(?![0-9])/);
  if (timeMatch) {
    const h = Number(timeMatch[1]);
    const min = Number(timeMatch[2]);
    if (h >= 0 && h <= 23 && min >= 0 && min <= 59) {
      hour = h;
      minute = min;
    }
  }

  const pad = (n: number) => String(n).padStart(2, '0');
  const isoDate = `${year}-${pad(month)}-${pad(day)}`;
  const dateLabel = formatGreekDate(isoDate);
  const timeLabel =
    hour !== undefined && minute !== undefined ? ` · ${pad(hour)}:${pad(minute)}` : '';

  return {
    year,
    month,
    day,
    hour,
    minute,
    isoDate,
    label: `${dateLabel}${timeLabel}`,
  };
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function downloadIcsEvent(
  title: string,
  location: string,
  desc: string,
  month: number,
  day: number,
  options?: { year?: number; hour?: number; minute?: number; url?: string }
) {
  const now = new Date();
  let year = options?.year ?? now.getFullYear();
  if (!options?.year) {
    const target = new Date(year, month - 1, day);
    if (target < now) year += 1;
  }
  const pad = (n: number) => String(n).padStart(2, '0');

  let dtStartLine: string;
  let dtEndLine: string;
  const fileStamp = `${year}${pad(month)}${pad(day)}`;

  if (options?.hour !== undefined && options?.minute !== undefined) {
    const startDt = new Date(year, month - 1, day, options.hour, options.minute);
    const endDt = new Date(startDt.getTime() + 2 * 60 * 60 * 1000); // 2-hour duration
    const fmt = (d: Date) =>
      `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(
        d.getMinutes()
      )}00`;
    dtStartLine = `DTSTART:${fmt(startDt)}`;
    dtEndLine = `DTEND:${fmt(endDt)}`;
  } else {
    const start = `${year}${pad(month)}${pad(day)}`;
    const endDate = new Date(year, month - 1, day + 1);
    const end = `${endDate.getFullYear()}${pad(endDate.getMonth() + 1)}${pad(endDate.getDate())}`;
    dtStartLine = `DTSTART;VALUE=DATE:${start}`;
    dtEndLine = `DTEND;VALUE=DATE:${end}`;
  }

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Enosi Dafnaion Doridas 1935//Psifiakos Dafnos//EL',
    'BEGIN:VEVENT',
    `UID:dafnos-${fileStamp}-${Date.now()}@enosidafnou.blogspot.com`,
    dtStartLine,
    dtEndLine,
    `SUMMARY:${escapeIcsText(title)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(desc)}`,
  ];
  if (options?.url) {
    lines.push(`URL:${options.url}`);
  }
  lines.push('END:VEVENT', 'END:VCALENDAR');

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dafnos-${fileStamp}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function shareContent(title: string, text: string, url: string): Promise<'shared' | 'copied'> {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch {
      // fall through to clipboard
    }
  }
  try {
    await navigator.clipboard.writeText(`${title}\n${url}`);
  } catch {
    // ignore
  }
  return 'copied';
}
