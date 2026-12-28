// Ελέγχει το feed του blog, στέλνει Web Push ειδοποιήσεις και ενημερώνει τα συγκεντρωτικά στατιστικά Δ.Σ.
import crypto from 'node:crypto';
import admin from 'firebase-admin';
import * as webpush from 'web-push';

const FEED = 'https://enosidafnou.blogspot.com/feeds/posts/default?alt=json&max-results=1';
const SITE = 'https://diamatha.github.io/psifiakos-dafnos/';
const VAPID_PUBLIC =
  'BJDuJOpe728olH3PiE7sqnJNsuK-FQgMkEwinAW51sXbaBWjpO9xc0NPBPDghh4dMDjrRFS2MFr3D9_ofqLZ-HA';

admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA_KEY)) });
const db = admin.firestore();

async function syncBoardStats() {
  const pin = (process.env.BOARD_STATS_KEY || '').trim();
  if (!pin) return;
  const docId = crypto.createHash('sha256').update(`dafnos-board:${pin}`).digest('hex');

  const [dlSnap, devSnap, pushSnap] = await Promise.all([
    db.collection('apk_downloads').get(),
    db.collection('apk_devices').get(),
    db.collection('webpush_subs').get(),
  ]);

  const downloadsBySource = {};
  let lastDownloadAt = '';
  for (const d of dlSnap.docs) {
    const data = d.data();
    const src = String(data.source || 'other');
    downloadsBySource[src] = (downloadsBySource[src] || 0) + 1;
    const ts = data.ts?.toDate ? data.ts.toDate().toISOString() : '';
    if (ts && ts > lastDownloadAt) lastDownloadAt = ts;
  }

  const devicesByVersion = {};
  for (const d of devSnap.docs) {
    const ver = String(d.data().version || '?');
    devicesByVersion[ver] = (devicesByVersion[ver] || 0) + 1;
  }

  const pushByPlatform = {};
  for (const d of pushSnap.docs) {
    const ep = String(d.data().endpoint || '');
    const ua = String(d.data().ua || '');
    let label = 'Άλλο';
    if (ep.includes('push.apple.com')) label = 'Apple (iPad / iPhone)';
    else if (ep.includes('fcm.googleapis.com') || /android/i.test(ua)) label = 'Android Chrome';
    else if (/chrome|firefox|edg/i.test(ua)) label = 'Υπολογιστής';
    pushByPlatform[label] = (pushByPlatform[label] || 0) + 1;
  }

  await db.doc(`board_stats/${docId}`).set({
    totalDownloads: dlSnap.size,
    downloadsBySourceJson: JSON.stringify(downloadsBySource),
    lastDownloadAt,
    activeApkDevices: devSnap.size,
    devicesByVersionJson: JSON.stringify(devicesByVersion),
    webPushSubscribers: pushSnap.size,
    pushByPlatformJson: JSON.stringify(pushByPlatform),
    updatedAt: new Date().toISOString(),
  });
  console.log(`Stats synced: dl=${dlSnap.size}, apkDev=${devSnap.size}, push=${pushSnap.size}`);
}

await syncBoardStats();

webpush.setVapidDetails('mailto:enosidafnou@gmail.com', VAPID_PUBLIC, process.env.VAPID_PRIVATE_KEY);

const testMessage = (process.env.TEST_MESSAGE || '').trim();
let bodyText = testMessage;

if (!bodyText) {
  const feed = await (await fetch(FEED)).json();
  const entry = feed?.feed?.entry?.[0];
  if (!entry) { console.log('Κενό feed'); process.exit(0); }
  const id = entry.id.$t;
  bodyText = entry.title?.$t || 'Νέα ανακοίνωση';

  const stateRef = db.doc('meta/state');
  const snap = await stateRef.get();
  const last = snap.exists ? snap.data().lastId : null;
  if (!last) { await stateRef.set({ lastId: id }); console.log('Αρχικοποίηση, χωρίς αποστολή'); process.exit(0); }
  if (last === id) { console.log('Καμία νέα ανάρτηση'); process.exit(0); }
  await stateRef.set({ lastId: id, notifiedAt: admin.firestore.FieldValue.serverTimestamp() });
}

const subsSnap = await db.collection('webpush_subs').get();
const payload = JSON.stringify({
  web_push: 8030,
  notification: {
    title: '📢 Νέα ανακοίνωση',
    body: bodyText,
    navigate: `${SITE}?announcement=latest`,
    icon: `${SITE}icons/icon-192.png`,
  },
});

console.log(`Αποστολή "${bodyText}" → ${subsSnap.size} Web Push συνδρομές`);
let ok = 0;
let fail = 0;
for (const docSnap of subsSnap.docs) {
  const d = docSnap.data();
  const host = (() => { try { return new URL(d.endpoint).host; } catch { return '?'; } })();
  try {
    const res = await webpush.sendNotification(
      { endpoint: d.endpoint, keys: { p256dh: d.p256dh, auth: d.auth } },
      payload,
      { TTL: 86400, urgency: 'high' }
    );
    ok++;
    console.log(`OK [${host}] status=${res.statusCode}`);
  } catch (err) {
    fail++;
    console.log(`ERR [${host}] status=${err?.statusCode || '?'} msg=${err?.body || err?.message}`);
    if (err?.statusCode === 404 || err?.statusCode === 410) {
      await docSnap.ref.delete();
    }
  }
}
console.log(`WebPush σύνολο: επιτυχία ${ok}, αποτυχία ${fail}`);
