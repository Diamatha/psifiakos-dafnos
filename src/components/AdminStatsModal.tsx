import React, { useEffect, useState } from 'react';
import { BarChart3, Bell, Download, Lock, RefreshCw, Smartphone, X } from 'lucide-react';

const PROJECT_ID = 'dafnos-push-1935';
const API_KEY = 'AIzaSyCWJSKlCaZIVSqm1cmVKNFXMw1unc3nHYc';
const SESSION_KEY = 'dafnos_board_pin';

interface BoardStatsData {
  totalDownloads: number;
  downloadsBySource: Record<string, number>;
  lastDownloadAt: string;
  activeApkDevices: number;
  devicesByVersion: Record<string, number>;
  webPushSubscribers: number;
  pushByPlatform: Record<string, number>;
  updatedAt: string;
}

interface AdminStatsModalProps {
  open: boolean;
  onClose: () => void;
}

async function hashPin(pin: string): Promise<string> {
  const bytes = new TextEncoder().encode(`dafnos-board:${pin.trim()}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function parseJsonMap(raw?: string): Record<string, number> {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed ? parsed : {};
  } catch {
    return {};
  }
}

const SOURCE_LABELS: Record<string, string> = {
  install_modal: 'Κουμπί «Εγκατάσταση»',
  association_hub: 'Καρτέλα «Σύλλογος»',
  update_banner: 'Ενημέρωση έκδοσης',
};

export const AdminStatsModal: React.FC<AdminStatsModalProps> = ({ open, onClose }) => {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState<BoardStatsData | null>(null);

  const loadWithPin = async (candidatePin: string) => {
    const clean = candidatePin.trim();
    if (!clean) return;
    setLoading(true);
    setError('');
    try {
      const id = await hashPin(clean);
      const url =
        `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}` +
        `/databases/(default)/documents/board_stats/${id}?key=${API_KEY}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (res.status === 404 || res.status === 403) {
        sessionStorage.removeItem(SESSION_KEY);
        setStats(null);
        setError('Λάθος κωδικός Δ.Σ.');
        return;
      }
      if (!res.ok) {
        setError('Αδυναμία φόρτωσης στατιστικών. Δοκιμάστε ξανά.');
        return;
      }
      const doc = await res.json();
      const f = doc.fields || {};
      setStats({
        totalDownloads: Number(f.totalDownloads?.integerValue || 0),
        downloadsBySource: parseJsonMap(f.downloadsBySourceJson?.stringValue),
        lastDownloadAt: String(f.lastDownloadAt?.stringValue || ''),
        activeApkDevices: Number(f.activeApkDevices?.integerValue || 0),
        devicesByVersion: parseJsonMap(f.devicesByVersionJson?.stringValue),
        webPushSubscribers: Number(f.webPushSubscribers?.integerValue || 0),
        pushByPlatform: parseJsonMap(f.pushByPlatformJson?.stringValue),
        updatedAt: String(f.updatedAt?.stringValue || ''),
      });
      sessionStorage.setItem(SESSION_KEY, clean);
      setPin(clean);
    } catch {
      setError('Σφάλμα σύνδεσης. Ελέγξτε το διαδίκτυο.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved && !stats) {
      loadWithPin(saved);
    }
  }, [open]);

  if (!open) return null;

  const formatDateTime = (iso: string) => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString('el-GR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-gold-500/45 bg-charcoal p-6 space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-gold-400">
            <BarChart3 className="w-5 h-5" />
            <h3 className="font-heritage text-xl font-bold text-white">Στατιστικά Δ.Σ.</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Κλείσιμο"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!stats ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadWithPin(pin);
            }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-4 text-xs text-parchment/75 flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <span>
                Ιδιωτικός πίνακας για το Διοικητικό Συμβούλιο (ανώνυμες μετρήσεις χρήσης, χωρίς
                προσωπικά δεδομένα).
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-parchment/80 mb-1.5">
                Κωδικός Πρόσβασης Δ.Σ. (PIN)
              </label>
              <input
                type="password"
                inputMode="numeric"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Εισάγετε τον 6ψήφιο κωδικό"
                autoFocus
                className="w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-white tracking-widest placeholder:tracking-normal focus:outline-none focus:border-gold-400"
              />
            </div>

            {error && <p className="text-xs font-semibold text-red-300">{error}</p>}

            <button
              type="submit"
              disabled={loading || !pin.trim()}
              className="w-full rounded-xl bg-gold-500 hover:bg-gold-400 disabled:opacity-50 text-obsidian font-extrabold text-sm py-3 transition-colors"
            >
              {loading ? 'Έλεγχος…' : 'Είσοδος στον Πίνακα'}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl border border-gold-500/35 bg-obsidian p-3.5 text-center">
                <Download className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                <div className="text-2xl font-extrabold text-white">{stats.totalDownloads}</div>
                <div className="text-[11px] text-parchment/70 leading-tight mt-0.5">
                  Λήψεις .apk
                </div>
              </div>

              <div className="rounded-2xl border border-gold-500/35 bg-obsidian p-3.5 text-center">
                <Smartphone className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                <div className="text-2xl font-extrabold text-white">{stats.activeApkDevices}</div>
                <div className="text-[11px] text-parchment/70 leading-tight mt-0.5">
                  Ενεργά .apk
                </div>
              </div>

              <div className="rounded-2xl border border-gold-500/35 bg-obsidian p-3.5 text-center">
                <Bell className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                <div className="text-2xl font-extrabold text-white">
                  {stats.webPushSubscribers}
                </div>
                <div className="text-[11px] text-parchment/70 leading-tight mt-0.5">
                  Ειδοποιήσεις
                </div>
              </div>
            </div>

            {/* Breakdowns */}
            <div className="space-y-2.5 text-xs">
              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5 space-y-1.5">
                <div className="font-bold text-gold-300">Ενεργές συσκευές .apk ανά έκδοση</div>
                {Object.keys(stats.devicesByVersion).length === 0 ? (
                  <div className="text-parchment/60">Καμία καταγραφή ακόμα</div>
                ) : (
                  Object.entries(stats.devicesByVersion).map(([ver, count]) => (
                    <div key={ver} className="flex justify-between text-parchment/85">
                      <span>Έκδοση v{ver}</span>
                      <span className="font-bold text-white">{count}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5 space-y-1.5">
                <div className="font-bold text-gold-300">Εγγραφές ειδοποιήσεων (Web Push)</div>
                {Object.keys(stats.pushByPlatform).length === 0 ? (
                  <div className="text-parchment/60">Καμία εγγραφή ακόμα</div>
                ) : (
                  Object.entries(stats.pushByPlatform).map(([plat, count]) => (
                    <div key={plat} className="flex justify-between text-parchment/85">
                      <span>{plat}</span>
                      <span className="font-bold text-white">{count}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5 space-y-1.5">
                <div className="font-bold text-gold-300">Προέλευση λήψεων .apk</div>
                {Object.keys(stats.downloadsBySource).length === 0 ? (
                  <div className="text-parchment/60">Καμία καταγραφή ακόμα</div>
                ) : (
                  Object.entries(stats.downloadsBySource).map(([src, count]) => (
                    <div key={src} className="flex justify-between text-parchment/85">
                      <span>{SOURCE_LABELS[src] || src}</span>
                      <span className="font-bold text-white">{count}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-[11px] text-parchment/60">
              <span>Τελευταία ενημέρωση: {formatDateTime(stats.updatedAt)}</span>
              <button
                type="button"
                onClick={() => loadWithPin(pin)}
                disabled={loading}
                className="inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-white/15 px-2.5 py-1.5 text-gold-300 font-bold"
              >
                <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                Ανανέωση
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
