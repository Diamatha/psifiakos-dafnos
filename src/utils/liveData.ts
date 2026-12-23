import { BLOG_URL, BlogPost, FALLBACK_POSTS, VILLAGE_CENTER } from '../data/villageData';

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
    const res = await fetch(url);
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

export function formatGreekDate(iso: string, lang: 'el' | 'en'): string {
  if (!iso) return '';
  const d = new Date(iso + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(lang === 'el' ? 'el-GR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function downloadIcsEvent(title: string, location: string, desc: string, month: number, day: number) {
  const now = new Date();
  let year = now.getFullYear();
  const target = new Date(year, month - 1, day);
  if (target < now) year += 1;
  const pad = (n: number) => String(n).padStart(2, '0');
  const start = `${year}${pad(month)}${pad(day)}`;
  const endDate = new Date(year, month - 1, day + 1);
  const end = `${endDate.getFullYear()}${pad(endDate.getMonth() + 1)}${pad(endDate.getDate())}`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Enosi Dafnaion Doridas 1935//Psifiakos Dafnos//EL',
    'BEGIN:VEVENT',
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${desc.replace(/\n/g, ' ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dafnos-${start}.ics`;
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
