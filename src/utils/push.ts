import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: 'AIzaSyCWJSKlCaZIVSqm1cmVKNFXMw1unc3nHYc',
  authDomain: 'dafnos-push-1935.firebaseapp.com',
  projectId: 'dafnos-push-1935',
  storageBucket: 'dafnos-push-1935.firebasestorage.app',
  messagingSenderId: '1031792623137',
  appId: '1:1031792623137:web:531c9dc41ceeede1dcad60',
};

const LS_KEY = 'dafnos_push_on';

export const pushSupportedBasic = (): boolean =>
  typeof window !== 'undefined' &&
  'serviceWorker' in navigator &&
  'PushManager' in window &&
  'Notification' in window;

export const pushIsOn = (): boolean =>
  pushSupportedBasic() &&
  Notification.permission === 'granted' &&
  localStorage.getItem(LS_KEY) === '1';

export const disablePush = (): void => {
  localStorage.removeItem(LS_KEY);
};

/** Ζητά άδεια, παίρνει token FCM και το καταχωρεί (μόνο δημιουργία) στη Firestore. */
export async function enablePush(): Promise<'ok' | 'denied' | 'unsupported' | 'error'> {
  try {
    if (!pushSupportedBasic() || !(await isSupported())) return 'unsupported';
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return 'denied';
    const reg = await navigator.serviceWorker.ready;
    const app = initializeApp(firebaseConfig);
    const token = await getToken(getMessaging(app), { serviceWorkerRegistration: reg });
    if (!token) return 'error';
    const url =
      `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}` +
      `/databases/(default)/documents/tokens?documentId=${encodeURIComponent(token)}` +
      `&key=${firebaseConfig.apiKey}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          token: { stringValue: token },
          createdAt: { timestampValue: new Date().toISOString() },
          ua: { stringValue: navigator.userAgent.slice(0, 150) },
        },
      }),
    });
    // 409 = υπάρχει ήδη (ΟΚ)
    if (!res.ok && res.status !== 409) return 'error';
    localStorage.setItem(LS_KEY, '1');
    return 'ok';
  } catch {
    return 'error';
  }
}
