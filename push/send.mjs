// Ελέγχει το feed του blog και στέλνει πρότυπες / Declarative Web Push ειδοποιήσεις στις εγγεγραμμένες συσκευές.
import admin from 'firebase-admin';
import * as webpush from 'web-push';

const FEED = 'https://enosidafnou.blogspot.com/feeds/posts/default?alt=json&max-results=1';
const SITE = 'https://diamatha.github.io/psifiakos-dafnos/';
const VAPID_PUBLIC =
  'BJDuJOpe728olH3PiE7sqnJNsuK-FQgMkEwinAW51sXbaBWjpO9xc0NPBPDghh4dMDjrRFS2MFr3D9_ofqLZ-HA';

admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA_KEY)) });
const db = admin.firestore();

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

// 1) Πρότυπο W3C + Declarative Web Push (iOS/iPadOS 18.4+/26/27 & Android Chrome)
const subsSnap = await db.collection('webpush_subs').get();
const payload = JSON.stringify({
  web_push: 8030,
  notification: {
    title: '📢 Νέα ανακοίνωση',
    body: bodyText,
    navigate: SITE,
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

// 2) Παλαιές FCM εγγραφές (αν υπάρχουν ακόμα πριν ανοίξουν τη v2.9) — πλέον με webpush.notification & fcmOptions
const legacyTokens = (await db.collection('tokens').get()).docs.map((d) => d.data().token);
if (legacyTokens.length > 0) {
  console.log(`Legacy FCM tokens: ${legacyTokens.length}`);
  for (let i = 0; i < legacyTokens.length; i += 500) {
    const batch = legacyTokens.slice(i, i + 500);
    const res = await admin.messaging().sendEachForMulticast({
      tokens: batch,
      notification: { title: '📢 Νέα ανακοίνωση', body: bodyText },
      data: { title: '📢 Νέα ανακοίνωση', body: bodyText, url: SITE },
      webpush: {
        headers: { Urgency: 'high', TTL: '86400' },
        notification: {
          title: '📢 Νέα ανακοίνωση',
          body: bodyText,
          icon: `${SITE}icons/icon-192.png`,
        },
        fcmOptions: { link: SITE },
      },
    });
    await Promise.all(res.responses.map((r, j) => {
      const code = r.error?.code;
      if (code === 'messaging/registration-token-not-registered' || code === 'messaging/invalid-registration-token') {
        return db.collection('tokens').doc(batch[j]).delete();
      }
    }));
    console.log(`Legacy FCM: επιτυχία ${res.successCount}, αποτυχία ${res.failureCount}`);
  }
}
