import React, { useState } from 'react';
import {
  Bell,
  Download,
  ExternalLink,
  Mail,
  QrCode,
  Send,
  Shield,
  Smartphone,
  Users,
} from 'lucide-react';
import { pushSupportedBasic, pushIsOn, enablePush, disablePush } from '../utils/push';
import crestImg from '../assets/crest.png';
import qrImg from '../assets/qr-psifiakos-dafnos.png';
import {
  BLOG_URL,
  BOARD_MEMBERS,
  CONTACT_FORM_ACTION,
  MAILCHIMP_ACTION,
} from '../data/villageData';

interface AssociationHubProps {
  lang: 'el' | 'en';
  isAndroidBrowser?: boolean;
  isStandalone?: boolean;
  onOpenInstallGuide: () => void;
  onOpenQrModal: () => void;
}

export const AssociationHub: React.FC<AssociationHubProps> = ({
  lang,
  isAndroidBrowser = false,
  isStandalone = false,
  onOpenInstallGuide,
  onOpenQrModal,
}) => {
  const bridge = (window as any).AndroidBridge;
  const hasNativeNotif = !!bridge && typeof bridge.setNotifications === 'function';
  const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const webPushAvailable = !hasNativeNotif && pushSupportedBasic();
  const iosNeedsInstall = !hasNativeNotif && isIOSDevice && !isStandalone;
  const showNotifCard = hasNativeNotif || webPushAvailable || iosNeedsInstall;
  const [notifOn, setNotifOn] = useState<boolean>(
    hasNativeNotif ? !!bridge.notificationsEnabled() : pushIsOn()
  );
  const [notifMsg, setNotifMsg] = useState('');
  const toggleNotif = async () => {
    setNotifMsg('');
    if (hasNativeNotif) {
      const next = !notifOn;
      bridge.setNotifications(next);
      setNotifOn(next);
      return;
    }
    if (notifOn) {
      disablePush();
      setNotifOn(false);
      return;
    }
    const r = await enablePush();
    if (r === 'ok') setNotifOn(true);
    else if (r === 'denied') setNotifMsg('Οι ειδοποιήσεις έχουν αποκλειστεί. Επιτρέψτε τες από τις ρυθμίσεις της συσκευής.');
    else if (r === 'unsupported') setNotifMsg('Η συσκευή ή το πρόγραμμα περιήγησης δεν υποστηρίζει ειδοποιήσεις.');
    else setNotifMsg('Κάτι πήγε στραβά. Δοκιμάστε ξανά αργότερα.');
  };
  return (
    <div className="space-y-8 pb-6">
      {/* Identity Card */}
      <section className="rounded-3xl border border-gold-500/30 bg-gradient-to-br from-charcoal to-obsidian p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
        <img
          src={crestImg}
          alt="Ένωση Δαφναίων Δωρίδας 1935"
          className="w-24 h-24 rounded-full ring-2 ring-gold-500/60 bg-obsidian p-1 shrink-0"
        />
        <div className="text-center sm:text-left">
          <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            Ιστορικός Σύλλογος από το 1935
          </div>
          <h1 className="font-heritage text-[1.65rem] sm:text-3xl lg:text-4xl font-bold text-white leading-[1.15] mt-1.5">
            Ένωση Δαφναίων Δωρίδας 1935
          </h1>
          <p className="mt-2 text-sm text-parchment/75 max-w-2xl leading-relaxed">
            {lang === 'el'
              ? 'Ενώνουμε τους Δαφναίους της Ελλάδας και του εξωτερικού, διαφυλάσσουμε την ιστορία, τις παραδόσεις και την ψηφιακή μνήμη του χωριού μας.'
              : 'Connecting Dafnaioi in Greece and abroad while preserving the history, traditions, and digital heritage of our village.'}
          </p>
          <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2.5">
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-bold text-xs px-4 py-2 transition-colors"
            >
              {lang === 'el' ? 'Ιστολόγιο Ένωσης' : 'Official Blog'}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="mailto:enosidafnou@gmail.com"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-parchment font-semibold text-xs px-4 py-2 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-gold-400" />
              enosidafnou@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Users className="w-5 h-5 text-gold-400" />
          <h2 className="font-heritage text-2xl sm:text-3xl font-bold text-white">
            {lang === 'el' ? 'Διοικητικό Συμβούλιο (7 Μέλη)' : 'Board of Directors (7 Members)'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {BOARD_MEMBERS.map((m, idx) => (
            <div
              key={m.name}
              className={`rounded-2xl border p-4 ${
                idx === 0
                  ? 'border-gold-400/50 bg-gradient-to-br from-gold-500/15 to-charcoal'
                  : 'border-white/10 bg-charcoal'
              }`}
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
                {lang === 'el' ? m.role : m.roleEn}
              </div>
              <div className="font-bold text-base text-white mt-1">{m.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact / Old Photos Submission & Newsletter */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact & Send Photos Form */}
        <section className="rounded-3xl border border-white/10 bg-charcoal p-6">
          <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <Send className="w-4 h-4" />
            {lang === 'el' ? 'Επικοινωνία & Ψηφιακή Μνήμη' : 'Contact & Photo Submissions'}
          </div>
          <h2 className="font-heritage text-2xl font-bold text-white mt-1">
            {lang === 'el'
              ? 'Στείλε μήνυμα ή παλιές φωτογραφίες'
              : 'Send a Message or Archival Photos'}
          </h2>
          <p className="text-xs text-parchment/70 mt-1 mb-5">
            {lang === 'el'
              ? 'Επικοινώνησε με το Δ.Σ., δήλωσε ενδιαφέρον εγγραφής μέλους ή στείλε παλιές φωτογραφίες του χωριού (π.χ. για τα 4 ξωκλήσια).'
              : 'Reach the Board, inquire about membership, or share archival village photos.'}
          </p>

          <form
            action={CONTACT_FORM_ACTION}
            method="POST"
            encType="multipart/form-data"
            target="_blank"
            className="space-y-3.5"
          >
            <input type="hidden" name="_subject" value="Μήνυμα από την εφαρμογή Ψηφιακός Δάφνος" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-parchment/80 mb-1">
                  {lang === 'el' ? 'Όνομα *' : 'First Name *'}
                </label>
                <input
                  type="text"
                  name="First-Name"
                  required
                  className="w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-parchment/80 mb-1">
                  {lang === 'el' ? 'Επώνυμο *' : 'Last Name *'}
                </label>
                <input
                  type="text"
                  name="Last-Name"
                  required
                  className="w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-parchment/80 mb-1">Email *</label>
              <input
                type="email"
                name="email"
                required
                className="w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-parchment/80 mb-1">
                {lang === 'el' ? 'Επισύναψη φωτογραφίας / αρχείου (προαιρετικό)' : 'Attach photo / file (optional)'}
              </label>
              <input
                type="file"
                name="attachment"
                className="w-full rounded-xl border border-white/15 bg-obsidian px-3 py-2 text-xs text-parchment/80 file:mr-3 file:rounded-lg file:border-0 file:bg-gold-500/20 file:px-3 file:py-1 file:text-xs file:font-bold file:text-gold-300"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-parchment/80 mb-1">
                {lang === 'el' ? 'Μήνυμα *' : 'Message *'}
              </label>
              <textarea
                name="message"
                rows={4}
                required
                className="w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-gold-400"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-bold text-sm py-3 transition-colors"
            >
              {lang === 'el' ? 'Αποστολή στην Ένωση' : 'Send to Association'}
            </button>
          </form>
        </section>

        {/* Newsletter + PWA Install + Legal */}
        <div className="space-y-6">
          <section className="rounded-3xl border border-white/10 bg-charcoal p-6">
            <div className="flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-wider">
              <Bell className="w-4 h-4" />
              Newsletter
            </div>
            <h2 className="font-heritage text-2xl font-bold text-white mt-1">
              {lang === 'el' ? 'Εγγραφή σε Ενημερώσεις' : 'Subscribe to Updates'}
            </h2>
            <p className="text-xs text-parchment/70 mt-1 mb-4">
              {lang === 'el'
                ? 'Λάβε νέα, προσκλήσεις σε ανταμώματα και νέα φύλλα της εφημερίδας «Ο Δάφνος» στο email σου.'
                : 'Receive announcements, event invitations, and new newspaper issues by email.'}
            </p>
            <form
              action={MAILCHIMP_ACTION}
              method="POST"
              target="_blank"
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  name="FNAME"
                  required
                  placeholder={lang === 'el' ? 'Όνομα *' : 'First Name *'}
                  className="w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-parchment/45 focus:outline-none focus:border-gold-400"
                />
                <input
                  type="text"
                  name="LNAME"
                  required
                  placeholder={lang === 'el' ? 'Επώνυμο *' : 'Last Name *'}
                  className="w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-parchment/45 focus:outline-none focus:border-gold-400"
                />
              </div>
              <input
                type="email"
                name="EMAIL"
                required
                placeholder="Email *"
                className="w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-parchment/45 focus:outline-none focus:border-gold-400"
              />
              <div className="hidden" aria-hidden="true">
                <input type="text" name="b_a053a0d2010667909c1564385_5609df0ff2" tabIndex={-1} defaultValue="" />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl border border-gold-500/50 bg-gold-500/15 hover:bg-gold-500/25 text-gold-300 font-bold text-sm py-2.5 transition-colors"
              >
                {lang === 'el' ? 'Εγγραφή στο Newsletter' : 'Subscribe'}
              </button>
            </form>
          </section>

          {showNotifCard && (
            <section className="rounded-3xl border border-gold-500/25 bg-gradient-to-br from-charcoal to-obsidian p-6 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 text-gold-400 font-bold text-sm">
                    <Bell className="w-4 h-4" />
                    Ειδοποιήσεις ανακοινώσεων
                  </div>
                  <p className="text-xs text-parchment/75 leading-relaxed">
                    {iosNeedsInstall
                      ? 'Στο iPhone οι ειδοποιήσεις δουλεύουν αφού προσθέσεις την εφαρμογή στην Οθόνη Αφετηρίας (Κοινοποίηση → Προσθήκη στην οθόνη αφετηρίας) και την ανοίξεις από εκεί. Απαιτείται iOS 16.4 ή νεότερο.'
                      : 'Λάβε ειδοποίηση στο κινητό σου όταν ανεβαίνει νέα ανακοίνωση του Συλλόγου.'}
                  </p>
                </div>
                {!iosNeedsInstall && (
                  <button
                    type="button"
                    onClick={toggleNotif}
                    aria-pressed={notifOn}
                    className={`shrink-0 rounded-xl font-extrabold text-xs px-4 py-2.5 transition-colors ${notifOn ? 'bg-gold-500 text-obsidian' : 'border border-gold-500/50 text-gold-300'}`}
                  >
                    {notifOn ? '🔔 Ενεργές' : '🔕 Ενεργοποίηση'}
                  </button>
                )}
              </div>
              {notifMsg && <p className="text-xs text-red-300">{notifMsg}</p>}
            </section>
          )}

          <section className="rounded-3xl border border-gold-500/25 bg-gradient-to-br from-charcoal to-obsidian p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 text-gold-400 font-bold text-sm">
                  <Smartphone className="w-4 h-4" />
                  {isStandalone ? 'Μοιράσου την Εφαρμογή' : 'Εγκατάσταση & Μοίρασμα Εφαρμογής'}
                </div>
                <p className="text-xs text-parchment/75 leading-relaxed">
                  {isStandalone
                    ? 'Δείξε το QR code σε συγχωριανούς και φίλους για να εγκαταστήσουν τον «Ψηφιακό Δάφνο» στο κινητό τους σε 5 δευτερόλεπτα.'
                    : 'Αποθήκευσε τον «Ψηφιακό Δάφνο» στο κινητό σου ή δείξε το QR code σε συγχωριανούς για να την κατεβάσουν σε 5 δευτερόλεπτα.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenQrModal}
                aria-label="Μεγέθυνση QR Code"
                className="shrink-0 rounded-2xl bg-white p-1.5 border-2 border-gold-500/50 hover:scale-105 transition-transform shadow-lg"
              >
                <img
                  src={qrImg}
                  alt="QR Code Ψηφιακός Δάφνος"
                  className="w-20 h-20 object-contain"
                />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {isStandalone ? (
                <button
                  type="button"
                  onClick={onOpenQrModal}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs px-4 py-2.5 transition-colors"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  Προβολή QR Code
                </button>
              ) : isAndroidBrowser ? (
                <>
                  <a
                    href="./download/PsifiakosDafnos.apk"
                    download="PsifiakosDafnos.apk"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs px-4 py-2.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Λήψη Android (.apk)
                  </a>
                  <button
                    type="button"
                    onClick={onOpenQrModal}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs px-4 py-2.5 transition-colors"
                  >
                    <QrCode className="w-3.5 h-3.5 text-gold-400" />
                    Κωδικός QR
                  </button>
                  <button
                    type="button"
                    onClick={onOpenInstallGuide}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-parchment/80 font-semibold text-xs px-3.5 py-2.5 transition-colors"
                  >
                    Ή μέσω Chrome
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onOpenQrModal}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs px-4 py-2.5 transition-colors"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    Προβολή QR Code
                  </button>
                  <button
                    type="button"
                    onClick={onOpenInstallGuide}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs px-4 py-2.5 transition-colors"
                  >
                    Οδηγίες εγκατάστασης
                  </button>
                </>
              )}
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-wrap gap-4 text-xs text-parchment/65">
              <a
                href={`${BLOG_URL}/p/blog-page_89.html`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-gold-300"
              >
                <Shield className="w-3.5 h-3.5" />
                {lang === 'el' ? 'Πολιτική Απορρήτου' : 'Privacy Policy'}
              </a>
              <a
                href={`${BLOG_URL}/p/blog-page_98.html`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-300"
              >
                {lang === 'el' ? 'Δήλωση Ιδιοκτησίας' : 'Ownership Notice'}
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
