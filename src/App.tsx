import React, { useEffect, useState } from 'react';
import {
  Bell,
  BookOpen,
  Compass,
  Download,
  Home,
  Newspaper,
  QrCode,
  Share,
  Share2,
  Users,
  X,
} from 'lucide-react';
import crestImg from './assets/crest.png';
import qrImg from './assets/qr-psifiakos-dafnos.png';
import { HomeView, TabKey } from './components/HomeView';
import { MapExplore } from './components/MapExplore';
import { NewspaperArchive } from './components/NewspaperArchive';
import { HeritageArchive } from './components/HeritageArchive';
import { AssociationHub } from './components/AssociationHub';
import { AdminStatsModal } from './components/AdminStatsModal';
import {
  BlogPost,
  FALLBACK_POSTS,
  NEWSPAPER_ISSUES,
  NewspaperIssue,
  VIDEOS,
  VideoItem,
} from './data/villageData';
import {
  fetchDafnosWeather,
  fetchLiveBloggerPosts,
  fetchLiveNewspaperIssues,
  fetchLivePhotoArchive,
  fetchLiveVideos,
  GalleryPhoto,
  LiveWeather,
  shareContent,
} from './utils/liveData';
import {
  isApkOutdated,
  LATEST_APK_VERSION,
  parseApkVersion,
  trackApkDevice,
  trackApkDownload,
} from './utils/apkStats';
import { syncPushSubscription } from './utils/push';

const APP_PUBLIC_URL = 'https://diamatha.github.io/psifiakos-dafnos/';
const APK_DOWNLOAD_URL = './download/PsifiakosDafnos.apk';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function App() {
  const [tab, setTab] = useState<TabKey>('home');
  const [archiveSubTab, setArchiveSubTab] = useState<'history' | 'photos' | 'videos'>('history');
  const [posts, setPosts] = useState<BlogPost[]>(FALLBACK_POSTS);
  const [issues, setIssues] = useState<NewspaperIssue[]>(NEWSPAPER_ISSUES);
  const [videos, setVideos] = useState<VideoItem[]>(VIDEOS);
  const [livePhotos, setLivePhotos] = useState<GalleryPhoto[]>([]);
  const [livePhotosTotal, setLivePhotosTotal] = useState<number | undefined>(undefined);
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [weather, setWeather] = useState<LiveWeather | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showAdminStats, setShowAdminStats] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isAndroidBrowser, setIsAndroidBrowser] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [apkVersion, setApkVersion] = useState<string | null>(null);
  const [dismissApkUpdate, setDismissApkUpdate] = useState(false);
  const [announcementBanner, setAnnouncementBanner] = useState<{ title: string; body?: string } | null>(null);
  const [openLatestSignal, setOpenLatestSignal] = useState(0);
  const [weatherRefreshing, setWeatherRefreshing] = useState(false);

  useEffect(() => {
    const ua = window.navigator.userAgent || '';
    const detectedApkVer = parseApkVersion(ua);
    const isNativeApp = !!detectedApkVer || /PsifiakosDafnosApp/i.test(ua);
    const androidDetected = /android/i.test(ua);
    const standalone =
      isNativeApp ||
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    const iosDetected =
      /iPad|iPhone|iPod/i.test(ua) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    setIsStandalone(standalone);
    setIsAndroid(androidDetected);
    setIsAndroidBrowser(androidDetected && !isNativeApp);
    setIsIOS(iosDetected);
    if (detectedApkVer) {
      setApkVersion(detectedApkVer);
      trackApkDevice(detectedApkVer);
    } else {
      syncPushSubscription();
    }
    const params = new URLSearchParams(window.location.search);
    if (params.get('stats') === '1') {
      setShowAdminStats(true);
    }
    if (params.get('announcement') === 'latest') {
      setTab('home');
      setOpenLatestSignal((n) => n + 1);
    }
  }, []);

  const refreshWeatherNow = async () => {
    setWeatherRefreshing(true);
    const w = await fetchDafnosWeather();
    if (w) setWeather(w);
    setWeatherRefreshing(false);
    return w;
  };

  useEffect(() => {
    let lastPostsAt = 0;
    let lastWeatherOkAt = 0;
    let retryTimer = 0;
    const SEEN_KEY = 'dafnos_seen_post_id';

    const refreshLiveData = (force = false) => {
      const now = Date.now();
      if (force || now - lastPostsAt >= 3 * 60 * 1000) {
        lastPostsAt = now;
        fetchLiveBloggerPosts().then((live) => {
          if (live.length > 0 && live !== FALLBACK_POSTS) {
            setPosts(live);
            setIsLiveSynced(true);
            try {
              const latestId = live[0].id;
              const prevSeen = localStorage.getItem(SEEN_KEY);
              if (!prevSeen) {
                localStorage.setItem(SEEN_KEY, latestId);
              } else if (prevSeen !== latestId) {
                setAnnouncementBanner({
                  title: '📢 Νέα ανακοίνωση',
                  body: live[0].title,
                });
              }
            } catch {
              // ignore
            }
          }
        });
        fetchLiveNewspaperIssues().then((liveIssues) => {
          if (liveIssues.length > 0) {
            setIssues(liveIssues);
          }
        });
        fetchLiveVideos().then((liveVideos) => {
          if (liveVideos.length > 0) {
            setVideos(liveVideos);
          }
        });
        fetchLivePhotoArchive().then((archive) => {
          if (archive && archive.photos.length > 0) {
            setLivePhotos(archive.photos);
            setLivePhotosTotal(archive.total);
          }
        });
      }

      if (force || now - lastWeatherOkAt >= 3 * 60 * 1000) {
        setWeatherRefreshing(true);
        fetchDafnosWeather().then((w) => {
          setWeatherRefreshing(false);
          if (w) {
            lastWeatherOkAt = Date.now();
            setWeather(w);
          } else if (!retryTimer) {
            // If network wasn't ready right at device unlock, retry once after 2.5s
            retryTimer = window.setTimeout(() => {
              retryTimer = 0;
              fetchDafnosWeather().then((w2) => {
                if (w2) {
                  lastWeatherOkAt = Date.now();
                  setWeather(w2);
                }
              });
            }, 2500);
          }
        });
      }
    };

    refreshLiveData(true);

    const onVisible = () => {
      if (!document.hidden) refreshLiveData(false);
    };
    const onOnline = () => refreshLiveData(true);

    const onSwMessage = (ev: MessageEvent) => {
      const data = ev.data;
      if (!data || typeof data !== 'object') return;
      if (data.type === 'DAFNOS_PUSH_BANNER') {
        setAnnouncementBanner({ title: data.title || '📢 Νέα ανακοίνωση', body: data.body });
        refreshLiveData(true);
      } else if (data.type === 'DAFNOS_OPEN_LATEST') {
        setTab('home');
        setOpenLatestSignal((n) => n + 1);
        setAnnouncementBanner(null);
        refreshLiveData(true);
      }
    };
    const onApkAnnouncement = (ev: Event) => {
      const detail = (ev as CustomEvent<{ title?: string }>).detail;
      setAnnouncementBanner({
        title: '📢 Νέα ανακοίνωση',
        body: detail?.title || 'Δείτε τη νέα ανακοίνωση του Συλλόγου.',
      });
      refreshLiveData(true);
    };
    const onApkOpenLatest = () => {
      setTab('home');
      setOpenLatestSignal((n) => n + 1);
      setAnnouncementBanner(null);
      refreshLiveData(true);
    };

    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);
    window.addEventListener('pageshow', onVisible);
    window.addEventListener('online', onOnline);
    window.addEventListener('dafnos-new-announcement', onApkAnnouncement);
    window.addEventListener('dafnos-open-latest', onApkOpenLatest);
    navigator.serviceWorker?.addEventListener('message', onSwMessage);
    const interval = window.setInterval(() => {
      if (!document.hidden) refreshLiveData(false);
    }, 15 * 60 * 1000);

    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
      window.removeEventListener('pageshow', onVisible);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('dafnos-new-announcement', onApkAnnouncement);
      window.removeEventListener('dafnos-open-latest', onApkOpenLatest);
      navigator.serviceWorker?.removeEventListener('message', onSwMessage);
      window.clearInterval(interval);
      if (retryTimer) window.clearTimeout(retryTimer);
    };
  }, []);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
  };

  const handleNavigate = (nextTab: TabKey, sub?: 'history' | 'photos' | 'videos') => {
    setTab(nextTab);
    if (sub) setArchiveSubTab(sub);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerChromeInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        showToast('Η εφαρμογή εγκαταστάθηκε!');
        setShowInstallModal(false);
      }
      setDeferredPrompt(null);
    }
  };

  const handleInstallClick = async () => {
    // On Android browser, always show Option A modal (primary .apk + Chrome fallback)
    if (isAndroidBrowser) {
      setShowInstallModal(true);
      return;
    }
    if (deferredPrompt) {
      await triggerChromeInstall();
    } else {
      setShowInstallModal(true);
    }
  };

  const handleShareApp = async () => {
    const res = await shareContent(
      'Ψηφιακός Δάφνος — Ένωση Δαφναίων Δωρίδας 1935',
      'Η επίσημη δωρεάν εφαρμογή του Δάφνου Δωρίδας (χάρτης GPS, 56 τεύχη «Ο Δάφνος», ιστορία, φωτογραφίες & νέα).',
      APP_PUBLIC_URL
    );
    showToast(res === 'copied' ? 'Ο σύνδεσμος αντιγράφηκε!' : 'Έτοιμο για κοινοποίηση!');
  };

  const navItems: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'home', label: 'Αρχική', icon: <Home className="w-5 h-5" /> },
    { key: 'map', label: 'Χάρτης', icon: <Compass className="w-5 h-5" /> },
    { key: 'newspaper', label: 'Εφημερίδα', icon: <Newspaper className="w-5 h-5" /> },
    { key: 'archive', label: 'Αρχείο', icon: <BookOpen className="w-5 h-5" /> },
    { key: 'association', label: 'Σύλλογος', icon: <Users className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-obsidian text-parchment flex flex-col">
      {/* Sticky Top Header with iOS/iPadOS safe-area support */}
      <header
        className="sticky top-0 z-40 border-b border-gold-500/25 bg-obsidian/95 backdrop-blur-md"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2.5 text-left min-w-0 shrink-0"
          >
            <img
              src={crestImg}
              alt="Δάφνος 1935"
              className="w-10 h-10 rounded-full ring-1 ring-gold-500/60 bg-charcoal p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <div className="font-heritage text-lg sm:text-xl font-bold text-white leading-none truncate">
                Ψηφιακός Δάφνος
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold text-gold-400 tracking-wide truncate mt-0.5">
                Ένωση Δαφναίων Δωρίδας 1935
              </div>
            </div>
          </button>

          {/* Desktop Navigation (lg+ so portrait tablets never squeeze the brand title) */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Κύρια πλοήγηση">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavigate(item.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                  tab === item.key
                    ? 'bg-gold-500/20 text-gold-300 border border-gold-500/45'
                    : 'text-parchment/80 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <span className="[&>svg]:w-4 [&>svg]:h-4">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Controls: Share QR + Install PWA (hidden once installed) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowQrModal(true)}
              aria-label="Κωδικός QR εφαρμογής"
              title="Μοιράσου την εφαρμογή (QR)"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold-500/35 bg-white/5 hover:bg-gold-500/15 px-2.5 py-1.5 text-xs font-bold text-gold-300 transition-colors"
            >
              <QrCode className="w-4 h-4" />
              <span className="hidden sm:inline">QR</span>
            </button>
            {!isStandalone && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs px-3 py-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Εγκατάσταση</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 pt-5 pb-24 lg:pb-10">
        {announcementBanner && (
          <div
            role="status"
            className="mb-4 rounded-2xl border border-gold-400/75 bg-gradient-to-r from-gold-500/25 via-charcoal to-charcoal p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xl"
          >
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-9 h-9 rounded-xl bg-gold-500 text-obsidian flex items-center justify-center shrink-0">
                <Bell className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold uppercase tracking-wider text-gold-300">
                  {announcementBanner.title}
                </div>
                {announcementBanner.body && (
                  <div className="text-sm font-bold text-white truncate mt-0.5">
                    {announcementBanner.body}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setTab('home');
                  setOpenLatestSignal((n) => n + 1);
                  setAnnouncementBanner(null);
                  try {
                    if (posts[0]?.id) localStorage.setItem('dafnos_seen_post_id', posts[0].id);
                  } catch {
                    // ignore
                  }
                }}
                className="rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs px-3.5 py-2 transition-colors"
              >
                Προβολή
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnnouncementBanner(null);
                  try {
                    if (posts[0]?.id) localStorage.setItem('dafnos_seen_post_id', posts[0].id);
                  } catch {
                    // ignore
                  }
                }}
                aria-label="Κλείσιμο ειδοποίησης"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-parchment/80"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
        {isApkOutdated(apkVersion) && !dismissApkUpdate && (
          <div className="mb-4 rounded-2xl border border-gold-400/60 bg-gradient-to-r from-gold-500/20 via-charcoal to-charcoal p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-lg">
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-gold-300">
                Νέα έκδοση εφαρμογής (v{LATEST_APK_VERSION})
              </div>
              <div className="text-xs text-parchment/80 mt-0.5">
                Έχετε την v{apkVersion}. Κάντε ενημέρωση για ειδοποιήσεις ανακοινώσεων &amp; βελτιώσεις.
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={APK_DOWNLOAD_URL}
                download="PsifiakosDafnos.apk"
                onClick={() => trackApkDownload('update_banner')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs px-3.5 py-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Ενημέρωση τώρα
              </a>
              <button
                type="button"
                onClick={() => setDismissApkUpdate(true)}
                aria-label="Κλείσιμο"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-parchment/80"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
        {tab === 'home' && (
          <HomeView
            lang="el"
            posts={posts}
            isLiveSynced={isLiveSynced}
            weather={weather}
            onRefreshWeather={() => { refreshWeatherNow(); }}
            weatherRefreshing={weatherRefreshing}
            onNavigate={handleNavigate}
            onToast={showToast}
            isStandalone={isStandalone}
            onOpenQrModal={() => setShowQrModal(true)}
            issuesCount={issues.length}
            videosCount={videos.length}
            photosCount={livePhotosTotal}
            openLatestSignal={openLatestSignal}
          />
        )}
        {tab === 'map' && <MapExplore lang="el" onToast={showToast} />}
        {tab === 'newspaper' && <NewspaperArchive lang="el" issues={issues} />}
        {tab === 'archive' && (
          <HeritageArchive
            lang="el"
            initialSubTab={archiveSubTab}
            videos={videos}
            photos={livePhotos}
          />
        )}
        {tab === 'association' && (
          <AssociationHub
            lang="el"
            isAndroidBrowser={isAndroidBrowser}
            isStandalone={isStandalone}
            onOpenInstallGuide={() => setShowInstallModal(true)}
            onOpenQrModal={() => setShowQrModal(true)}
            onOpenAdminStats={() => setShowAdminStats(true)}
          />
        )}
      </main>

      {/* Desktop Footer */}
      <footer className="hidden lg:block border-t border-white/10 py-6 text-center text-xs text-parchment/55">
        © Ένωση Δαφναίων Δωρίδας 1935 · Ψηφιακός Δάφνος · Βαρδούσια Δωρίδας
      </footer>

      {/* Mobile & Tablet Portrait Bottom App Tab Bar */}
      <nav
        aria-label="Πλοήγηση εφαρμογής"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-gold-500/25 bg-obsidian/95 backdrop-blur-lg"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavigate(item.key)}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  active ? 'text-gold-400' : 'text-parchment/60'
                }`}
              >
                <span className={active ? 'scale-110 transition-transform' : ''}>
                  {item.icon}
                </span>
                <span className="text-[10px] font-bold">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Share App QR Modal */}
      {showQrModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowQrModal(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-gold-500/45 bg-charcoal p-6 shadow-2xl space-y-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-left">
              <div className="flex items-center gap-2.5">
                <img src={crestImg} alt="Δάφνος 1935" className="w-10 h-10 rounded-full" />
                <div>
                  <h3 className="font-bold text-white text-base leading-tight">
                    Μοιράσου την Εφαρμογή
                  </h3>
                  <p className="text-[11px] text-gold-400 font-semibold">
                    Ψηφιακός Δάφνος · Δωρεάν
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                aria-label="Κλείσιμο"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-inner inline-block mx-auto border-2 border-gold-500/50">
              <img
                src={qrImg}
                alt="QR Code Ψηφιακός Δάφνος"
                className="w-60 h-60 sm:w-64 sm:h-64 object-contain mx-auto"
              />
            </div>

            <div className="space-y-1">
              <p className="text-sm font-bold text-white">
                Σαρώστε με την κάμερα του κινητού σας
              </p>
              <p className="text-xs text-gold-400 font-semibold">
                diamatha.github.io/psifiakos-dafnos
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleShareApp}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs py-2.5 px-3 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                Κοινοποίηση
              </button>
              <a
                href="./qr-psifiakos-dafnos.png"
                download="qr-psifiakos-dafnos.png"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 text-white font-bold text-xs py-2.5 px-3 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-gold-400" />
                Λήψη QR
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Install PWA / App Modal (auto-filtered per device) */}
      {showInstallModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowInstallModal(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-gold-500/40 bg-charcoal p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={crestImg} alt="Δάφνος 1935" className="w-11 h-11 rounded-full" />
                <div>
                  <h3 className="font-bold text-white">Εγκατάσταση Εφαρμογής</h3>
                  <p className="text-xs text-gold-400">
                    {isAndroid
                      ? 'Android · Δωρεάν'
                      : isIOS
                      ? 'iPhone / iPad (Safari) · Δωρεάν'
                      : 'Android · iPhone · iPad'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                aria-label="Κλείσιμο"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-parchment/85">
              {/* Android Browser — Option A: Primary .apk + subtle Chrome fallback */}
              {isAndroidBrowser && (
                <>
                  <div className="rounded-2xl border border-gold-500/40 bg-gradient-to-br from-gold-500/15 to-obsidian/80 p-4 space-y-3">
                    <div className="font-bold text-gold-300 flex items-center gap-1.5">
                      <Download className="w-4 h-4" /> Εφαρμογή Android (.apk)
                    </div>
                    <a
                      href={APK_DOWNLOAD_URL}
                      download="PsifiakosDafnos.apk"
                      onClick={() => trackApkDownload('install_modal')}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-sm py-3 px-4 transition-colors shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      Λήψη Εφαρμογής Android (.apk)
                    </a>
                    <p className="text-[11px] text-parchment/70 leading-relaxed">
                      Μικρό αρχείο (726 KB). Μόλις κατέβει, πάτησε <strong>Εγκατάσταση</strong> (αν ζητήσει άδεια για άγνωστες εφαρμογές, πάτησε <em>Να επιτρέπεται</em>).
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-obsidian/60 p-3.5 space-y-2">
                    <div className="text-xs font-semibold text-parchment/75">
                      Ή εγκατάσταση χωρίς αρχείο μέσω Chrome:
                    </div>
                    {deferredPrompt ? (
                      <button
                        type="button"
                        onClick={triggerChromeInstall}
                        className="w-full rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-parchment font-bold text-xs py-2 px-3 transition-colors"
                      >
                        Προσθήκη από Chrome (χωρίς .apk)
                      </button>
                    ) : (
                      <p className="text-xs text-parchment/65 leading-relaxed">
                        Πάτα τις 3 τελείες (⋮) πάνω δεξιά στον Chrome και διάλεξε «Εγκατάσταση εφαρμογής» ή «Προσθήκη στην αρχική οθόνη».
                      </p>
                    )}
                  </div>
                </>
              )}

              {/* Already inside Android APK */}
              {isAndroid && !isAndroidBrowser && (
                <div className="rounded-2xl border border-gold-500/35 bg-obsidian/70 p-4 space-y-3">
                  <p className="leading-relaxed text-white font-semibold">
                    Η εφαρμογή «Ψηφιακός Δάφνος» είναι ήδη εγκατεστημένη στη συσκευή Android σας!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowInstallModal(false);
                      setShowQrModal(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs py-2.5 px-3 transition-colors"
                  >
                    <QrCode className="w-4 h-4" />
                    Μοιράσου με QR Code
                  </button>
                </div>
              )}

              {/* iPhone / iPad — ONLY Safari instructions */}
              {isIOS && !isAndroid && (
                <div className="rounded-2xl border border-gold-500/30 bg-obsidian/70 p-4 space-y-2">
                  <div className="font-bold text-gold-300 flex items-center gap-1.5">
                    <Share className="w-4 h-4" /> iPhone / iPad (Safari)
                  </div>
                  <p className="leading-relaxed">
                    Πάτα το κουμπί <strong>Κοινή χρήση</strong> (τετράγωνο με το βελάκι) και διάλεξε <strong>«Προσθήκη στην οθόνη Αφετηρίας»</strong>.
                  </p>
                </div>
              )}

              {/* Desktop / Other — Show concise guide for mobile + quick QR button */}
              {!isAndroid && !isIOS && (
                <>
                  <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5">
                    <div className="font-bold text-gold-300 flex items-center gap-1.5 mb-1">
                      <Share className="w-4 h-4" /> iPhone / iPad (Safari)
                    </div>
                    <p className="leading-relaxed">
                      Πάτα το κουμπί Κοινή χρήση (τετράγωνο με το βελάκι) και διάλεξε «Προσθήκη στην οθόνη Αφετηρίας».
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5">
                    <div className="font-bold text-gold-300 flex items-center gap-1.5 mb-1">
                      <Download className="w-4 h-4" /> Android
                    </div>
                    <p className="leading-relaxed">
                      Άνοιξε τη σελίδα από Android κινητό για άμεση λήψη της εφαρμογής (.apk) ή προσθήκη μέσω Chrome.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowInstallModal(false);
                      setShowQrModal(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs py-2.5 px-3 transition-colors"
                  >
                    <QrCode className="w-4 h-4" />
                    Άνοιγμα QR Code για σάρωση από κινητό
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <AdminStatsModal open={showAdminStats} onClose={() => setShowAdminStats(false)} />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-gold-400/50 bg-charcoal/95 backdrop-blur px-4 py-2 text-xs font-bold text-gold-300 shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
