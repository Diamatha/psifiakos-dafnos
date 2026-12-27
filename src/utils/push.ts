const PROJECT_ID = 'dafnos-push-1935';
const API_KEY = 'AIzaSyCWJSKlCaZIVSqm1cmVKNFXMw1unc3nHYc';
const VAPID_PUBLIC_KEY =
  'BJDuJOpe728olH3PiE7sqnJNsuK-FQgMkEwinAW51sXbaBWjpO9xc0NPBPDghh4dMDjrRFS2MFr3D9_ofqLZ-HA';

const LS_KEY = 'dafnos_push_on';

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function uint8Equal(a: ArrayBuffer | null | undefined, b: Uint8Array): boolean {
  if (!a) return false;
  const view = new Uint8Array(a);
  if (view.length !== b.length) return false;
  for (let i = 0; i < view.length; i++) {
    if (view[i] !== b[i]) return false;
  }
  return true;
}

function arrayBufferToBase64Url(buf: ArrayBuffer | null): string {
  if (!buf) return '';
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return window.btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hashEndpoint(endpoint: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(endpoint);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let h = 2166136261;
  for (let i = 0; i < endpoint.length; i++) {
    h ^= endpoint.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `sub_${(h >>> 0).toString(16)}_${endpoint.length}`;
}

export const pushSupportedBasic = (): boolean =>
  typeof window !== 'undefined' &&
  'Notification' in window &&
  (('serviceWorker' in navigator && 'PushManager' in window) || 'pushManager' in window);

export const pushIsOn = (): boolean =>
  pushSupportedBasic() &&
  Notification.permission === 'granted' &&
  localStorage.getItem(LS_KEY) === '1';

async function getPushManager(): Promise<PushManager | null> {
  // Prefer standard ServiceWorkerRegistration.pushManager so SW also works everywhere
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready;
      if (reg && reg.pushManager) return reg.pushManager;
    } catch {
      // ignore
    }
  }
  // Fallback for Safari Declarative Web Push window.pushManager
  const winPm = (window as unknown as { pushManager?: PushManager }).pushManager;
  return winPm || null;
}

async function saveSubscription(sub: PushSubscription): Promise<boolean> {
  const json = sub.toJSON();
  const endpoint = json.endpoint || sub.endpoint;
  const p256dh = json.keys?.p256dh || arrayBufferToBase64Url(sub.getKey('p256dh'));
  const auth = json.keys?.auth || arrayBufferToBase64Url(sub.getKey('auth'));
  if (!endpoint || !p256dh || !auth) return false;

  const docId = await hashEndpoint(endpoint);
  const url =
    `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}` +
    `/databases/(default)/documents/webpush_subs/${encodeURIComponent(docId)}` +
    `?key=${API_KEY}`;

  const res = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        endpoint: { stringValue: endpoint },
        p256dh: { stringValue: p256dh },
        auth: { stringValue: auth },
        createdAt: { timestampValue: new Date().toISOString() },
        ua: { stringValue: navigator.userAgent.slice(0, 150) },
      },
    }),
  });
  return res.ok;
}

async function subscribeWithVapid(): Promise<boolean> {
  const pm = await getPushManager();
  if (!pm) return false;
  const appKey = urlBase64ToUint8Array(VAPID_PUBLIC_KEY);
  let sub = await pm.getSubscription();
  if (sub && !uint8Equal(sub.options?.applicationServerKey, appKey)) {
    try {
      await sub.unsubscribe();
    } catch {
      // ignore
    }
    sub = null;
  }
  if (!sub) {
    sub = await pm.subscribe({
      userVisibleOnly: true,
      applicationServerKey: appKey,
    });
  }
  return saveSubscription(sub);
}

export async function disablePush(): Promise<void> {
  localStorage.removeItem(LS_KEY);
  try {
    const pm = await getPushManager();
    const sub = await pm?.getSubscription();
    if (sub) await sub.unsubscribe();
  } catch {
    // ignore
  }
}

/** Συγχρονίζει σιωπηλά την εγγραφή αν ο χρήστης έχει ήδη δώσει άδεια. */
export async function syncPushSubscription(): Promise<void> {
  try {
    if (!pushIsOn()) return;
    await subscribeWithVapid();
  } catch {
    // ignore silent sync failures
  }
}

/** Ζητά άδεια, εγγράφει τη συσκευή σε πρότυπο W3C/Declarative Web Push και την αποθηκεύει. */
export async function enablePush(): Promise<'ok' | 'denied' | 'unsupported' | 'error'> {
  try {
    if (!pushSupportedBasic()) return 'unsupported';
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return 'denied';
    const saved = await subscribeWithVapid();
    if (!saved) return 'error';
    localStorage.setItem(LS_KEY, '1');
    return 'ok';
  } catch {
    return 'error';
  }
}
