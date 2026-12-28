import React, { useState } from 'react';
import { Bell, QrCode, Share2 } from 'lucide-react';
import { pushSupportedBasic, pushIsOn, enablePush, disablePush } from '../utils/push';

interface QuickActionsProps {
  isStandalone: boolean;
  onOpenQrModal: () => void;
  onToast: (msg: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ isStandalone, onOpenQrModal, onToast }) => {
  const bridge = (window as any).AndroidBridge;
  const hasNative = !!bridge && typeof bridge.setNotifications === 'function';
  const isIOS =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const iosNeedsInstall = !hasNative && isIOS && !isStandalone;
  const webPush = !hasNative && pushSupportedBasic();
  const showNotif = hasNative || webPush || iosNeedsInstall;
  const [on, setOn] = useState<boolean>(hasNative ? !!bridge.notificationsEnabled() : pushIsOn());

  const toggle = async () => {
    if (iosNeedsInstall) {
      onToast('Πρώτα: Κοινοποίηση → «Προσθήκη στην οθόνη αφετηρίας», και άνοιξέ την από εκεί.');
      return;
    }
    if (hasNative) {
      const next = !on;
      bridge.setNotifications(next);
      setOn(next);
      onToast(next ? 'Οι ειδοποιήσεις ενεργοποιήθηκαν 🔔' : 'Οι ειδοποιήσεις απενεργοποιήθηκαν');
      return;
    }
    if (on) {
      await disablePush();
      setOn(false);
      onToast('Οι ειδοποιήσεις απενεργοποιήθηκαν');
      return;
    }
    const r = await enablePush();
    if (r === 'ok') {
      setOn(true);
      onToast(
        isIOS
          ? 'Ενεργές 🔔 (Για μπάνερ στην κορυφή: Ρυθμίσεις → Γνωστοποιήσεις → Δάφνος 1935)'
          : 'Οι ειδοποιήσεις ενεργοποιήθηκαν 🔔'
      );
    }
    else if (r === 'denied') onToast('Οι ειδοποιήσεις είναι αποκλεισμένες. Επιτρέψτε τες από τις ρυθμίσεις της συσκευής.');
    else if (r === 'unsupported') onToast('Η συσκευή δεν υποστηρίζει ειδοποιήσεις.');
    else onToast('Κάτι πήγε στραβά. Δοκιμάστε ξανά αργότερα.');
  };

  const card = 'flex items-center gap-3 rounded-2xl border border-gold-500/30 bg-gradient-to-br from-charcoal to-obsidian hover:border-gold-400/70 p-3.5 text-left transition-colors';
  return (
    <section className={`grid gap-3 ${showNotif ? 'grid-cols-2' : 'grid-cols-1'}`} aria-label="Γρήγορες ενέργειες">
      {showNotif && (
        <button type="button" onClick={toggle} aria-pressed={on} className={card}>
          <span className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${on ? 'bg-gold-500 text-obsidian' : 'bg-gold-500/15 text-gold-400'}`}>
            <Bell className="w-5 h-5" />
          </span>
          <span className="min-w-0">
            <span className="block font-bold text-sm text-white leading-tight">Ειδοποιήσεις</span>
            <span className="block text-[11px] text-parchment/70 leading-snug mt-0.5">
              {on ? 'Ενεργές ✓' : 'Για νέες ανακοινώσεις'}
            </span>
          </span>
        </button>
      )}
      <button type="button" onClick={onOpenQrModal} className={card}>
        <span className="w-10 h-10 shrink-0 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center">
          {isStandalone ? <QrCode className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
        </span>
        <span className="min-w-0">
          <span className="block font-bold text-sm text-white leading-tight">Μοίρασε την εφαρμογή</span>
          <span className="block text-[11px] text-parchment/70 leading-snug mt-0.5">QR code &amp; σύνδεσμος</span>
        </span>
      </button>
    </section>
  );
};
