import React from 'react';
import { Copy, Share2, X } from 'lucide-react';
import { BlogPost } from '../data/villageData';
import { ExtractedAnnouncementEvent, shareContent } from '../utils/liveData';

interface SharePostModalProps {
  post: BlogPost | null;
  eventInfo?: ExtractedAnnouncementEvent;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function buildAnnouncementShareText(
  post: BlogPost,
  eventInfo?: ExtractedAnnouncementEvent
): string {
  const lines = [`📢 ${post.title}`];
  if (eventInfo?.label) {
    lines.push(`📅 ${eventInfo.label}`);
  }
  const cleanSummary = (post.summary || '').trim();
  if (cleanSummary && cleanSummary !== post.title) {
    lines.push('', cleanSummary.slice(0, 220) + (cleanSummary.length > 220 ? '…' : ''));
  }
  lines.push('', 'Ένωση Δαφναίων Δωρίδας 1935 · Ψηφιακός Δάφνος', post.url);
  return lines.join('\n');
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

export const SharePostModal: React.FC<SharePostModalProps> = ({
  post,
  eventInfo,
  onClose,
  onToast,
}) => {
  if (!post) return null;

  const fullText = buildAnnouncementShareText(post, eventInfo);
  const bridge = (window as unknown as { AndroidBridge?: { share?: (t: string, x: string, u: string) => void } })
    .AndroidBridge;
  const isNativeApk = !!bridge && typeof bridge.share === 'function';
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const shareFacebook = async () => {
    await copyText(fullText);
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(post.url)}&quote=${encodeURIComponent(fullText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onToast('Άνοιξε το Facebook (το κείμενο αντιγράφηκε για επικόλληση).');
  };

  const shareMessenger = async () => {
    await copyText(fullText);
    if (isNativeApk) {
      bridge!.share!(post.title, fullText, post.url);
      onToast('Επίλεξε Messenger από τη λίστα (το κείμενο αντιγράφηκε).');
      return;
    }
    if (isMobile) {
      window.location.href = `fb-messenger://share/?link=${encodeURIComponent(post.url)}`;
      onToast('Άνοιγμα Messenger — αν χρειαστεί, επικόλλησε το κείμενο.');
    } else {
      window.open('https://www.messenger.com/', '_blank', 'noopener,noreferrer');
      onToast('Το κείμενο αντιγράφηκε! Επικόλλησέ το στο Messenger.');
    }
  };

  const shareViber = async () => {
    await copyText(fullText);
    if (isNativeApk) {
      bridge!.share!(post.title, fullText, post.url);
      onToast('Επίλεξε Viber από τη λίστα (το κείμενο αντιγράφηκε).');
      return;
    }
    window.location.href = `viber://forward?text=${encodeURIComponent(fullText)}`;
    onToast('Άνοιγμα Viber (το κείμενο αντιγράφηκε).');
  };

  const shareInstagram = async () => {
    await copyText(fullText);
    if (isNativeApk) {
      bridge!.share!(post.title, fullText, post.url);
      onToast('Το κείμενο αντιγράφηκε! Επίλεξε Instagram.');
      return;
    }
    if (typeof navigator.share === 'function' && isMobile) {
      try {
        await navigator.share({ title: post.title, text: fullText, url: post.url });
        onToast('Έτοιμο για Instagram! (Το κείμενο αντιγράφηκε).');
        return;
      } catch {
        // user cancelled or unavailable -> fallback
      }
    }
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
    onToast('Το κείμενο & ο σύνδεσμος αντιγράφηκαν! Επικόλλησέ τα σε Story ή μήνυμα στο Instagram.');
  };

  const shareSystem = async () => {
    const res = await shareContent(post.title, fullText, post.url);
    onToast(res === 'copied' ? 'Το κείμενο αντιγράφηκε!' : 'Έτοιμο για κοινοποίηση!');
  };

  const copyAll = async () => {
    const ok = await copyText(fullText);
    onToast(ok ? 'Αντιγράφηκε το κείμενο & ο σύνδεσμος!' : 'Αποτυχία αντιγραφής.');
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-gold-500/45 bg-charcoal p-5 sm:p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
              Διάδωσε την Ανακοίνωση
            </div>
            <h3 className="font-heritage text-lg font-bold text-white leading-snug mt-0.5 line-clamp-2">
              {post.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Κλείσιμο"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={shareFacebook}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold text-xs py-3 px-3 transition-colors"
          >
            <span className="font-black text-sm leading-none">f</span>
            <span>Facebook</span>
          </button>

          <button
            type="button"
            onClick={shareMessenger}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#0084FF] hover:bg-[#0073E6] text-white font-bold text-xs py-3 px-3 transition-colors"
          >
            <span className="text-sm leading-none">💬</span>
            <span>Messenger</span>
          </button>

          <button
            type="button"
            onClick={shareViber}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#7360F2] hover:bg-[#6450E3] text-white font-bold text-xs py-3 px-3 transition-colors"
          >
            <span className="text-sm leading-none">📞</span>
            <span>Viber</span>
          </button>

          <button
            type="button"
            onClick={shareInstagram}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90 text-white font-bold text-xs py-3 px-3 transition-opacity"
          >
            <span className="text-sm leading-none">📷</span>
            <span>Instagram</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/10">
          <button
            type="button"
            onClick={copyAll}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-500/40 bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 font-bold text-xs py-2.5 px-3 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
            Αντιγραφή κειμένου
          </button>
          <button
            type="button"
            onClick={shareSystem}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-parchment font-bold text-xs py-2.5 px-3 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-gold-400" />
            Άλλη εφαρμογή
          </button>
        </div>
      </div>
    </div>
  );
};
