const PROJECT_ID = 'dafnos-push-1935';
const API_KEY = 'AIzaSyCWJSKlCaZIVSqm1cmVKNFXMw1unc3nHYc';
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

export const LATEST_APK_VERSION = '2.12';

export function parseApkVersion(ua: string): string | null {
  const m = ua.match(/PsifiakosDafnosApp\/(\d+(?:\.\d+)*)/i);
  return m ? m[1] : null;
}

export function isApkOutdated(current: string | null, latest = LATEST_APK_VERSION): boolean {
  if (!current) return false;
  const a = current.split('.').map((n) => parseInt(n, 10) || 0);
  const b = latest.split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const av = a[i] ?? 0;
    const bv = b[i] ?? 0;
    if (av < bv) return true;
    if (av > bv) return false;
  }
  return false;
}

/** Ανώνυμη καταγραφή κλικ λήψης .apk (χωρίς προσωπικά δεδομένα). */
export function trackApkDownload(source: string): void {
  try {
    fetch(`${BASE}/apk_downloads?key=${API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        fields: {
          ts: { timestampValue: new Date().toISOString() },
          source: { stringValue: source.slice(0, 35) },
          version: { stringValue: LATEST_APK_VERSION },
        },
      }),
    }).catch(() => {});
  } catch {
    // ignore
  }
}

/** Ανώνυμη καταγραφή ενεργής συσκευής .apk (1 φορά ανά 12 ώρες, τυχαίο UUID). */
export function trackApkDevice(version: string): void {
  try {
    const LAST_KEY = 'dafnos_apk_ping_ts';
    const DID_KEY = 'dafnos_apk_did';
    const last = Number(localStorage.getItem(LAST_KEY) || '0');
    if (Date.now() - last < 12 * 60 * 60 * 1000) return;

    let did = localStorage.getItem(DID_KEY);
    if (!did || did.length < 10) {
      did =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `d_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
      localStorage.setItem(DID_KEY, did);
    }

    fetch(`${BASE}/apk_devices/${encodeURIComponent(did)}?key=${API_KEY}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          deviceId: { stringValue: did },
          version: { stringValue: version.slice(0, 18) },
          lastSeen: { timestampValue: new Date().toISOString() },
        },
      }),
    })
      .then((res) => {
        if (res.ok) localStorage.setItem(LAST_KEY, String(Date.now()));
      })
      .catch(() => {});
  } catch {
    // ignore
  }
}
