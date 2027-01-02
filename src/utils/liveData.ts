import {
  BLOG_URL,
  BlogPost,
  FALLBACK_POSTS,
  NEWSPAPER_ARCHIVE_SCRIPT_URL,
  NEWSPAPER_ISSUES,
  NewspaperIssue,
  VIDEOS,
  VideoItem,
  VILLAGE_CENTER,
} from '../data/villageData';

export interface LiveWeather {
  temp: number;
  wind: number;
  code: number;
  labelEl: string;
  labelEn: string;
  icon: string;
  updatedAt: number;
  daily: { day: string; min: number; max: number; icon: string }[];
}

function isDafnosNight(date: Date = new Date()): boolean {
  const rad = Math.PI / 180;
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const dayOfYear = (date.getTime() - start) / 86400000;
  const b = (360 / 365) * (dayOfYear - 81) * rad;
  const decl = 23.44 * Math.sin(b) * rad;
  const eqtMin = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const solarNoonUtc = 12 - VILLAGE_CENTER.lng / 15 - eqtMin / 60;
  const utcHours =
    date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  const hourAngle = (utcHours - solarNoonUtc) * 15 * rad;
  const latRad = VILLAGE_CENTER.lat * rad;
  const sinElev =
    Math.sin(latRad) * Math.sin(decl) +
    Math.cos(latRad) * Math.cos(decl) * Math.cos(hourAngle);
  return sinElev < -0.0145;
}

function weatherCodeInfo(
  code: number,
  isNight = false
): { el: string; en: string; icon: string } {
  if (code === 0) {
    return { el: 'Αίθριος', en: 'Clear sky', icon: isNight ? '🌙' : '☀️' };
  }
  if (code <= 2) {
    return {
      el: 'Λίγες νεφώσεις',
      en: 'Partly cloudy',
      icon: isNight ? '☁️' : '⛅',
    };
  }
  if (code === 3) return { el: 'Συννεφιά', en: 'Overcast', icon: '☁️' };
  if (code === 45 || code === 48) return { el: 'Ομίχλη', en: 'Fog', icon: '🌫️' };
  if (code >= 51 && code <= 67) return { el: 'Βροχή', en: 'Rain', icon: '🌧️' };
  if (code >= 71 && code <= 77) return { el: 'Χιονόπτωση', en: 'Snowfall', icon: '❄️' };
  if (code >= 80 && code <= 82) return { el: 'Μπόρες', en: 'Showers', icon: '🌦️' };
  if (code >= 95) return { el: 'Καταιγίδα', en: 'Thunderstorm', icon: '⛈️' };
  return { el: 'Μεταβλητός', en: 'Variable', icon: isNight ? '🌙' : '🌤️' };
}

function metSymbolInfo(
  sym: string,
  forceNight = false
): { el: string; en: string; icon: string; code: number } {
  const s = (sym || '').toLowerCase();
  const night = forceNight || s.includes('night');
  if (s.includes('thunder')) return { el: 'Καταιγίδα', en: 'Thunderstorm', icon: '⛈️', code: 95 };
  if (s.includes('sleet')) return { el: 'Χιονόνερο', en: 'Sleet', icon: '🌨️', code: 68 };
  if (s.includes('snow')) return { el: 'Χιονόπτωση', en: 'Snowfall', icon: '❄️', code: 73 };
  if (s.includes('rainshowers')) return { el: 'Μπόρες', en: 'Showers', icon: '🌦️', code: 80 };
  if (s.includes('rain')) return { el: 'Βροχή', en: 'Rain', icon: '🌧️', code: 61 };
  if (s.includes('fog')) return { el: 'Ομίχλη', en: 'Fog', icon: '🌫️', code: 45 };
  if (s.startsWith('cloudy')) return { el: 'Συννεφιά', en: 'Overcast', icon: '☁️', code: 3 };
  if (s.startsWith('partlycloudy')) {
    return {
      el: 'Λίγες νεφώσεις',
      en: 'Partly cloudy',
      icon: night ? '☁️' : '⛅',
      code: 2,
    };
  }
  if (s.startsWith('fair')) {
    return { el: 'Αίθριος', en: 'Fair', icon: night ? '🌙' : '🌤️', code: 1 };
  }
  if (s.startsWith('clearsky')) {
    return { el: 'Αίθριος', en: 'Clear sky', icon: night ? '🌙' : '☀️', code: 0 };
  }
  return { el: 'Μεταβλητός', en: 'Variable', icon: night ? '🌙' : '🌤️', code: 1 };
}

const GREEK_DAYS = ['Κυρ', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ'];

function athensDateAndHour(isoUtc: string): { date: string; hour: number } {
  const d = new Date(isoUtc);
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Athens',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hour12: false,
    }).formatToParts(d);
    const get = (t: string) => parts.find((p) => p.type === t)?.value || '00';
    return {
      date: `${get('year')}-${get('month')}-${get('day')}`,
      hour: Number(get('hour')) % 24,
    };
  } catch {
    const shifted = new Date(d.getTime() + 2 * 3600 * 1000);
    return {
      date: shifted.toISOString().slice(0, 10),
      hour: shifted.getUTCHours(),
    };
  }
}

async function fetchJsonWithTimeout(url: string, ms = 8000): Promise<unknown> {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = ctrl ? window.setTimeout(() => ctrl.abort(), ms) : 0;
  try {
    const res = await fetch(url, { cache: 'no-store', signal: ctrl?.signal });
    if (!res.ok) return null;
    return await res.json();
  } finally {
    if (timer) window.clearTimeout(timer);
  }
}

async function fetchFromMetNorway(): Promise<LiveWeather | null> {
  try {
    const url = `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${VILLAGE_CENTER.lat}&lon=${VILLAGE_CENTER.lng}&altitude=1050`;
    const data = (await fetchJsonWithTimeout(url)) as {
      properties?: {
        timeseries?: Array<{
          time: string;
          data: {
            instant?: { details?: { air_temperature?: number; wind_speed?: number } };
            next_1_hours?: { summary?: { symbol_code?: string } };
            next_6_hours?: { summary?: { symbol_code?: string } };
            next_12_hours?: { summary?: { symbol_code?: string } };
          };
        }>;
      };
    } | null;
    const ts = data?.properties?.timeseries;
    if (!Array.isArray(ts) || ts.length === 0) return null;

    const nowMs = Date.now();
    let best = ts[0];
    let bestDiff = Math.abs(Date.parse(best.time) - nowMs);
    for (const item of ts.slice(0, 12)) {
      const diff = Math.abs(Date.parse(item.time) - nowMs);
      if (diff < bestDiff) {
        best = item;
        bestDiff = diff;
      }
    }

    const curDetails = best.data?.instant?.details;
    if (typeof curDetails?.air_temperature !== 'number') return null;
    const nightNow = isDafnosNight();
    const curSym =
      best.data?.next_1_hours?.summary?.symbol_code ||
      best.data?.next_6_hours?.summary?.symbol_code ||
      best.data?.next_12_hours?.summary?.symbol_code ||
      (nightNow ? 'clearsky_night' : 'clearsky_day');
    const curInfo = metSymbolInfo(curSym, nightNow);

    const todayAthens = athensDateAndHour(new Date().toISOString()).date;
    const byDate = new Map<
      string,
      { min: number; max: number; sym: string; symScore: number }
    >();

    for (const entry of ts) {
      const t = entry.data?.instant?.details?.air_temperature;
      if (typeof t !== 'number') continue;
      const { date, hour } = athensDateAndHour(entry.time);
      if (date < todayAthens) continue;
      const sym =
        entry.data?.next_6_hours?.summary?.symbol_code ||
        entry.data?.next_1_hours?.summary?.symbol_code ||
        entry.data?.next_12_hours?.summary?.symbol_code ||
        'fair_day';
      const cleanSym = sym.replace(/_night$/i, '_day');
      const score = 24 - Math.abs(hour - 13);
      const prev = byDate.get(date);
      if (!prev) {
        byDate.set(date, { min: t, max: t, sym: cleanSym, symScore: score });
      } else {
        prev.min = Math.min(prev.min, t);
        prev.max = Math.max(prev.max, t);
        if (score > prev.symScore) {
          prev.sym = cleanSym;
          prev.symScore = score;
        }
      }
    }

    const daily = Array.from(byDate.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(0, 5)
      .map(([iso, val]) => {
        const d = new Date(iso + 'T12:00:00');
        return {
          day: GREEK_DAYS[d.getDay()],
          min: Math.round(val.min),
          max: Math.round(val.max),
          icon: metSymbolInfo(val.sym).icon,
        };
      });

    return {
      temp: Math.round(curDetails.air_temperature),
      wind: Math.round((curDetails.wind_speed || 0) * 3.6),
      code: curInfo.code,
      labelEl: curInfo.el,
      labelEn: curInfo.en,
      icon: curInfo.icon,
      updatedAt: Date.now(),
      daily,
    };
  } catch {
    return null;
  }
}

async function fetchFromOpenMeteo(): Promise<LiveWeather | null> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${VILLAGE_CENTER.lat}&longitude=${VILLAGE_CENTER.lng}&elevation=1050&current=temperature_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FAthens&forecast_days=5&_=${Math.floor(Date.now() / 60000)}`;
    const data = (await fetchJsonWithTimeout(url)) as {
      error?: boolean;
      current?: {
        temperature_2m: number;
        weather_code: number;
        wind_speed_10m: number;
        is_day?: number;
      };
      daily?: {
        time?: string[];
        weather_code: number[];
        temperature_2m_min: number[];
        temperature_2m_max: number[];
      };
    } | null;
    if (!data || data.error || !data.current) return null;
    const cur = data.current;
    const nightNow = cur.is_day !== undefined ? cur.is_day === 0 : isDafnosNight();
    const info = weatherCodeInfo(cur.weather_code, nightNow);
    const daily = (data.daily?.time || []).slice(0, 5).map((iso: string, i: number) => {
      const d = new Date(iso + 'T12:00:00');
      const dInfo = weatherCodeInfo(data.daily!.weather_code[i], false);
      return {
        day: GREEK_DAYS[d.getDay()],
        min: Math.round(data.daily!.temperature_2m_min[i]),
        max: Math.round(data.daily!.temperature_2m_max[i]),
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
      updatedAt: Date.now(),
      daily,
    };
  } catch {
    return null;
  }
}

async function fetchFromWttr(): Promise<LiveWeather | null> {
  try {
    const url = `https://wttr.in/${VILLAGE_CENTER.lat},${VILLAGE_CENTER.lng}?format=j1&_=${Math.floor(Date.now() / 60000)}`;
    const data = (await fetchJsonWithTimeout(url)) as {
      current_condition?: Array<{ temp_C?: string; windspeedKmph?: string; weatherCode?: string }>;
      weather?: Array<{ date: string; maxtempC: string; mintempC: string }>;
    } | null;
    const cur = data?.current_condition?.[0];
    if (!cur || cur.temp_C === undefined) return null;
    const wmoLike = Number(cur.weatherCode) === 113 ? 0 : Number(cur.weatherCode) <= 119 ? 2 : 3;
    const info = weatherCodeInfo(wmoLike, isDafnosNight());
    const dayInfo = weatherCodeInfo(wmoLike, false);
    const daily = (data?.weather || []).slice(0, 4).map((w) => {
      const d = new Date(w.date + 'T12:00:00');
      return {
        day: GREEK_DAYS[d.getDay()],
        min: Math.round(Number(w.mintempC)),
        max: Math.round(Number(w.maxtempC)),
        icon: dayInfo.icon,
      };
    });
    return {
      temp: Math.round(Number(cur.temp_C)),
      wind: Math.round(Number(cur.windspeedKmph || 0)),
      code: wmoLike,
      labelEl: info.el,
      labelEn: info.en,
      icon: info.icon,
      updatedAt: Date.now(),
      daily,
    };
  } catch {
    return null;
  }
}

export async function fetchDafnosWeather(): Promise<LiveWeather | null> {
  return (
    (await fetchFromMetNorway()) ||
    (await fetchFromOpenMeteo()) ||
    (await fetchFromWttr())
  );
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
    .replace(/\/([sw]\d+(?:-[a-z0-9]+)*)\//i, '/s1200/')
    .replace(/=([sw]\d+(?:-[a-z0-9]+)*)$/i, '=s1200');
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
          const thumb = (e['media$thumbnail'] as { url?: string })?.url || '';
          const imgMatch = bodyHtml.match(/<img[^>]+src=["']([^"']+)["']/i);
          const rawImg = imgMatch ? imgMatch[1] : thumb;
          const image = rawImg ? upgradeBloggerImgUrl(rawImg) : '';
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

/**
 * Live sync of videos directly from Blogspot's Videos page (/p/blog-page_17.html)
 * via public Blogger Pages JSONP feed, merged with built-in VIDEOS seeds.
 */
export function fetchLiveVideos(): Promise<VideoItem[]> {
  return new Promise((resolve) => {
    const cbName = '__dafnosVideosCb_' + Date.now();
    const timer = window.setTimeout(() => {
      cleanup();
      resolve(VIDEOS);
    }, 6000);

    const script = document.createElement('script');
    function cleanup() {
      window.clearTimeout(timer);
      delete (window as unknown as Record<string, unknown>)[cbName];
      script.remove();
    }

    (window as unknown as Record<string, unknown>)[cbName] = (json: {
      feed?: { entry?: Array<Record<string, unknown>> };
    }) => {
      cleanup();
      try {
        const entries = json?.feed?.entry || [];
        const videoPage = entries.find((e) => {
          const links = (e.link as Array<{ rel: string; href: string }>) || [];
          return links.some((l) => (l.href || '').includes('blog-page_17.html'));
        });
        const rawHtml = (videoPage?.content as { $t?: string })?.$t || '';
        const match = rawHtml.match(/var\s+V\s*=\s*(\[[\s\S]*?\])\s*;/);
        if (!match) {
          resolve(VIDEOS);
          return;
        }
        const parsed = JSON.parse(match[1]) as Array<{
          id?: string;
          title?: string;
          description?: string;
        }>;
        if (!Array.isArray(parsed) || !parsed.length) {
          resolve(VIDEOS);
          return;
        }

        const knownIds = new Set(VIDEOS.map((v) => v.youtubeId));
        const extraFromBlog: VideoItem[] = [];
        for (const item of parsed) {
          const id = String(item?.id || '').trim();
          if (!id || knownIds.has(id)) continue;
          knownIds.add(id);
          extraFromBlog.push({
            title: String(item?.title || 'Βίντεο Δάφνου').trim(),
            youtubeId: id,
            url: `https://www.youtube.com/watch?v=${id}`,
            desc: String(item?.description || '').trim(),
          });
        }
        resolve([...extraFromBlog.reverse(), ...VIDEOS]);
      } catch {
        resolve(VIDEOS);
      }
    };

    script.src = `${BLOG_URL}/feeds/pages/default?alt=json-in-script&max-results=30&callback=${cbName}`;
    script.async = true;
    script.onerror = () => {
      cleanup();
      resolve(VIDEOS);
    };
    document.body.appendChild(script);
  });
}

export interface GalleryPhoto {
  url: string;
  largeUrl?: string;
  title: string;
  category: string;
}

export interface LivePhotoArchive {
  total: number;
  photos: GalleryPhoto[];
}

const PHOTOS_CACHE_DOC_URL =
  'https://firestore.googleapis.com/v1/projects/dafnos-push-1935/databases/(default)/documents/board_stats/' +
  '254da4727f37b28e1162bdbf31f70f0964131b82dfb4078caf4fd78da61e83bf?key=AIzaSyCWJSKlCaZIVSqm1cmVKNFXMw1unc3nHYc';

export async function fetchLivePhotoArchive(): Promise<LivePhotoArchive | null> {
  try {
    const res = await fetch(PHOTOS_CACHE_DOC_URL, { cache: 'no-store' });
    if (!res.ok) return null;
    const doc = (await res.json()) as {
      fields?: {
        totalPhotos?: { integerValue?: string; doubleValue?: number };
        categoriesJson?: { stringValue?: string };
      };
    };
    const rawCats = doc?.fields?.categoriesJson?.stringValue;
    if (!rawCats) return null;
    const parsedCats = JSON.parse(rawCats) as Array<{
      t?: string;
      p?: Array<{ id?: string; n?: string }>;
    }>;
    const photos: GalleryPhoto[] = [];
    for (const cat of parsedCats) {
      const catTitle = String(cat?.t || 'Φωτογραφίες');
      for (const item of cat?.p || []) {
        const id = String(item?.id || '').trim();
        if (!id) continue;
        photos.push({
          url: `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w900`,
          largeUrl: `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w2400`,
          title: String(item?.n || catTitle),
          category: catTitle,
        });
      }
    }
    const total = Number(doc?.fields?.totalPhotos?.integerValue ?? doc?.fields?.totalPhotos?.doubleValue) || photos.length;
    return photos.length ? { total, photos } : null;
  } catch {
    return null;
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
