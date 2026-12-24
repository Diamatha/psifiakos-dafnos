// Ελέγχει το feed του blog και στέλνει push σε όλες τις εγγεγραμμένες συσκευές όταν υπάρχει νέα ανάρτηση.
import admin from 'firebase-admin';

const FEED = 'https://enosidafnou.blogspot.com/feeds/posts/default?alt=json&max-results=1';
const SITE = 'https://diamatha.github.io/psifiakos-dafnos/';

admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA_KEY)) });
const db = admin.firestore();

const feed = await (await fetch(FEED)).json();
const entry = feed?.feed?.entry?.[0];
if (!entry) { console.log('Κενό feed'); process.exit(0); }
const id = entry.id.$t;
const title = entry.title?.$t || 'Νέα ανακοίνωση';

const stateRef = db.doc('meta/state');
const snap = await stateRef.get();
const last = snap.exists ? snap.data().lastId : null;
if (!last) { await stateRef.set({ lastId: id }); console.log('Αρχικοποίηση, χωρίς αποστολή'); process.exit(0); }
if (last === id) { console.log('Καμία νέα ανάρτηση'); process.exit(0); }
await stateRef.set({ lastId: id, notifiedAt: admin.firestore.FieldValue.serverTimestamp() });

const tokens = (await db.collection('tokens').get()).docs.map((d) => d.data().token);
console.log(`Νέα ανάρτηση: ${title} → ${tokens.length} συσκευές`);
for (let i = 0; i < tokens.length; i += 500) {
  const batch = tokens.slice(i, i + 500);
  const res = await admin.messaging().sendEachForMulticast({
    tokens: batch,
    data: { title: '📢 Νέα ανακοίνωση', body: title, url: SITE },
    webpush: { headers: { Urgency: 'high', TTL: '86400' } },
  });
  // καθαρισμός άκυρων tokens
  await Promise.all(res.responses.map((r, j) => {
    const code = r.error?.code;
    if (code === 'messaging/registration-token-not-registered' || code === 'messaging/invalid-registration-token') {
      return db.collection('tokens').doc(batch[j]).delete();
    }
  }));
  console.log(`Επιτυχία ${res.successCount}, αποτυχία ${res.failureCount}`);
}
