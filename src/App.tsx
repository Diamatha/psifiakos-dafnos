import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Compass,
  Download,
  Globe,
  Home,
  Newspaper,
  Share,
  Users,
  X,
} from 'lucide-react';
import crestImg from './assets/crest.png';
import { HomeView, TabKey } from './components/HomeView';
import { MapExplore } from './components/MapExplore';
import { NewspaperArchive } from './components/NewspaperArchive';
import { HeritageArchive } from './components/HeritageArchive';
import { AssociationHub } from './components/AssociationHub';
import { BlogPost, FALLBACK_POSTS } from './data/villageData';
import { fetchDafnosWeather, fetchLiveBloggerPosts, LiveWeather } from './utils/liveData';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function App() {
  const [tab, setTab] = useState<TabKey>('home');
  const [archiveSubTab, setArchiveSubTab] = useState<'history' | 'photos' | 'videos'>('history');
  const [lang, setLang] = useState<'el' | 'en'>('el');
  const [posts, setPosts] = useState<BlogPost[]>(FALLBACK_POSTS);
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [weather, setWeather] = useState<LiveWeather | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsStandalone(standalone);
  }, []);

  useEffect(() => {
    fetchLiveBloggerPosts().then((live) => {
      if (live.length > 0 && live !== FALLBACK_POSTS) {
        setPosts(live);
        setIsLiveSynced(true);
      }
    });
    fetchDafnosWeather().then((w) => {
      if (w) setWeather(w);
    });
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

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        showToast(lang === 'el' ? 'Η εφαρμογή εγκαταστάθηκε!' : 'App installed!');
      }
      setDeferredPrompt(null);
    } else {
      setShowInstallModal(true);
    }
  };

  const navItems: { key: TabKey; labelEl: string; labelEn: string; icon: React.ReactNode }[] = [
    { key: 'home', labelEl: 'Αρχική', labelEn: 'Home', icon: <Home className="w-5 h-5" /> },
    { key: 'map', labelEl: 'Χάρτης', labelEn: 'Map', icon: <Compass className="w-5 h-5" /> },
    { key: 'newspaper', labelEl: 'Εφημερίδα', labelEn: 'Press', icon: <Newspaper className="w-5 h-5" /> },
    { key: 'archive', labelEl: 'Αρχείο', labelEn: 'Archive', icon: <BookOpen className="w-5 h-5" /> },
    { key: 'association', labelEl: 'Σύλλογος', labelEn: 'Club', icon: <Users className="w-5 h-5" /> },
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
                {lang === 'el' ? 'Ψηφιακός Δάφνος' : 'Digital Dafnos'}
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold text-gold-400 tracking-wide truncate mt-0.5">
                {lang === 'el' ? 'Ένωση Δαφναίων Δωρίδας 1935' : 'Dafnaioi of Dorida 1935'}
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
                {lang === 'el' ? item.labelEl : item.labelEn}
              </button>
            ))}
          </nav>

          {/* Right Controls: Language + Install PWA (hidden once installed) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'el' ? 'en' : 'el'))}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-2.5 py-1.5 text-xs font-bold text-parchment"
              title="Αλλαγή γλώσσας / Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-gold-400" />
              {lang === 'el' ? 'EN' : 'ΕΛ'}
            </button>
            {!isStandalone && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs px-3 py-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {lang === 'el' ? 'Εγκατάσταση' : 'Install'}
                </span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 pt-5 pb-24 lg:pb-10">
        {tab === 'home' && (
          <HomeView
            lang={lang}
            posts={posts}
            isLiveSynced={isLiveSynced}
            weather={weather}
            onNavigate={handleNavigate}
            onToast={showToast}
          />
        )}
        {tab === 'map' && <MapExplore lang={lang} onToast={showToast} />}
        {tab === 'newspaper' && <NewspaperArchive lang={lang} />}
        {tab === 'archive' && <HeritageArchive lang={lang} initialSubTab={archiveSubTab} />}
        {tab === 'association' && (
          <AssociationHub
            lang={lang}
            onOpenInstallGuide={() => setShowInstallModal(true)}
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
                  {lang === 'el' ? item.labelEl : item.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Install PWA Instructions Modal (iOS / iPadOS / Android) */}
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
                  <h3 className="font-bold text-white">
                    {lang === 'el' ? 'Εγκατάσταση στο Κινητό' : 'Install Digital Dafnos'}
                  </h3>
                  <p className="text-xs text-gold-400">Android · iPhone · iPad</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-parchment/85">
              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5">
                <div className="font-bold text-gold-300 flex items-center gap-1.5 mb-1">
                  <Share className="w-4 h-4" /> iPhone / iPad (Safari)
                </div>
                <p className="leading-relaxed">
                  {lang === 'el'
                    ? 'Πάτα το κουμπί Κοινή χρήση (τετράγωνο με το βελάκι πάνω) και διάλεξε «Προσθήκη στην οθόνη Αφετηρίας».'
                    : 'Tap the Share button in Safari and select "Add to Home Screen".'}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-3.5">
                <div className="font-bold text-gold-300 flex items-center gap-1.5 mb-1">
                  <Download className="w-4 h-4" /> Android (Chrome)
                </div>
                <p className="leading-relaxed">
                  {lang === 'el'
                    ? 'Πάτα τις 3 τελείες (⋮) πάνω δεξιά και διάλεξε «Εγκατάσταση εφαρμογής» ή «Προσθήκη στην αρχική οθόνη».'
                    : 'Tap the menu (⋮) in Chrome and select "Install app" or "Add to Home screen".'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full border border-gold-400/50 bg-charcoal/95 backdrop-blur px-4 py-2 text-xs font-bold text-gold-300 shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
