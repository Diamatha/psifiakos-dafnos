import { QuickActions } from './QuickActions';
import { SharePostModal } from './SharePostModal';
import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CalendarPlus,
  Compass,
  ExternalLink,
  Film,
  Images,
  MapPin,
  Newspaper,
  RefreshCw,
  Search,
  Share2,
  Sparkles,
  Users,
  Wind,
  X,
} from 'lucide-react';
import crestImg from '../assets/crest.png';
import {
  BlogPost,
  HERO_COVER_IMAGE,
  MAP_POIS,
  NEWSPAPER_ISSUES,
  VIDEOS,
} from '../data/villageData';
import {
  downloadIcsEvent,
  extractAnnouncementEvent,
  ExtractedAnnouncementEvent,
  formatGreekDate,
  LiveWeather,
} from '../utils/liveData';

export type TabKey = 'home' | 'map' | 'newspaper' | 'archive' | 'association';

interface HomeViewProps {
  lang?: 'el' | 'en';
  posts: BlogPost[];
  isLiveSynced: boolean;
  weather: LiveWeather | null;
  onRefreshWeather?: () => void;
  weatherRefreshing?: boolean;
  onNavigate: (tab: TabKey, subTab?: 'history' | 'photos' | 'videos') => void;
  onToast: (msg: string) => void;
  isStandalone?: boolean;
  onOpenQrModal: () => void;
  issuesCount?: number;
  videosCount?: number;
  photosCount?: number;
  openLatestSignal?: number;
}

function getTodayIso(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export const HomeView: React.FC<HomeViewProps> = ({
  posts,
  weather,
  onRefreshWeather,
  weatherRefreshing = false,
  onNavigate,
  onToast,
  isStandalone = false,
  onOpenQrModal,
  issuesCount,
  videosCount,
  photosCount,
  openLatestSignal = 0,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [sharePost, setSharePost] = useState<BlogPost | null>(null);
  const [showAllPosts, setShowAllPosts] = useState(false);
  const [showCalPicker, setShowCalPicker] = useState(false);
  const [customCalDate, setCustomCalDate] = useState(getTodayIso());
  const [customCalTime, setCustomCalTime] = useState('');

  useEffect(() => {
    if (openLatestSignal > 0 && posts.length > 0) {
      openPost(posts[0]);
      try {
        localStorage.setItem('dafnos_seen_post_id', posts[0].id);
      } catch {
        // ignore
      }
    }
  }, [openLatestSignal, posts.length > 0 ? posts[0]?.id : '']);

  const eventByPostId = useMemo(() => {
    const map = new Map<string, ExtractedAnnouncementEvent>();
    for (const p of posts) {
      const ev = extractAnnouncementEvent(p);
      if (ev) map.set(p.id, ev);
    }
    return map;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return showAllPosts ? posts : posts.slice(0, 8);
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.date.includes(q)
    );
  }, [posts, searchQuery, showAllPosts]);

  const openPost = (post: BlogPost) => {
    setSelectedPost(post);
    const detected = eventByPostId.get(post.id);
    setShowCalPicker(false);
    setCustomCalDate(detected?.isoDate || getTodayIso());
    if (detected?.hour !== undefined && detected?.minute !== undefined) {
      const pad = (n: number) => String(n).padStart(2, '0');
      setCustomCalTime(`${pad(detected.hour)}:${pad(detected.minute)}`);
    } else {
      setCustomCalTime('');
    }
  };

  const handleSharePost = (post: BlogPost) => {
    setSharePost(post);
  };

  const handleQuickSaveEvent = (post: BlogPost, ev: ExtractedAnnouncementEvent) => {
    downloadIcsEvent(
      post.title,
      'Δάφνος Δωρίδας · Ένωση Δαφναίων 1935',
      post.summary || post.title,
      ev.month,
      ev.day,
      { year: ev.year, hour: ev.hour, minute: ev.minute, url: post.url }
    );
    onToast(`Υπενθύμιση ημερολογίου για ${ev.label}!`);
  };

  const handleSaveCustomCalendar = (post: BlogPost) => {
    const parts = customCalDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) {
      onToast('Επιλέξτε μια έγκυρη ημερομηνία.');
      return;
    }
    const [year, month, day] = parts;
    let hour: number | undefined;
    let minute: number | undefined;
    if (customCalTime) {
      const [h, m] = customCalTime.split(':').map(Number);
      if (!Number.isNaN(h) && !Number.isNaN(m)) {
        hour = h;
        minute = m;
      }
    }
    downloadIcsEvent(
      post.title,
      'Δάφνος Δωρίδας · Ένωση Δαφναίων 1935',
      post.summary || post.title,
      month,
      day,
      { year, hour, minute, url: post.url }
    );
    setShowCalPicker(false);
    onToast(`Κατέβηκε η υπενθύμιση για ${formatGreekDate(customCalDate)}!`);
  };

  const selectedEvent = selectedPost ? eventByPostId.get(selectedPost.id) : undefined;

  return (
    <div className="space-y-8 pb-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-gold-500/30 bg-charcoal shadow-2xl">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 scale-105"
          style={{ backgroundImage: `url(${HERO_COVER_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/45" />

        <div className="relative z-10 p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-3.5 lg:gap-5">
              <img
                src={crestImg}
                alt="Ένωση Δαφναίων Δωρίδας 1935"
                className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full ring-2 ring-gold-500/60 shadow-xl bg-obsidian/70 p-1"
              />
              <div className="min-w-0">
                <div className="inline-flex items-center justify-center lg:justify-start gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-gold-400 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Ψηφιακός Δάφνος · Από το 1935</span>
                </div>
                <h1 className="font-heritage text-[1.7rem] sm:text-4xl lg:text-5xl font-bold text-white leading-[1.15]">
                  Ένωση Δαφναίων Δωρίδας 1935
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-parchment/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Η ιστορία, ο χάρτης, οι εφημερίδες, οι φωτογραφίες και τα νέα του Δάφνου (πρώην
                  Βοστινίτσα) στα 1.050 μ. των Βαρδουσίων — πάντα στο κινητό σου.
                </p>
              </div>
            </div>

            {/* Live Weather Pill */}
            <div className="shrink-0 w-full max-w-md mx-auto lg:mx-0 lg:w-auto rounded-2xl border border-gold-500/30 bg-obsidian/75 backdrop-blur-md p-4 lg:min-w-[235px]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
                    Καιρός στον Δάφνο
                  </div>
                  <div className="text-xs text-parchment/60 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-gold-500" />
                    Βαρδούσια · 1.050μ
                  </div>
                </div>
                {weather ? (
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-white flex items-center gap-1.5">
                      <span>{weather.icon}</span>
                      <span>{weather.temp}°C</span>
                    </div>
                    <div className="text-xs text-parchment/75">{weather.labelEl}</div>
                  </div>
                ) : (
                  <div className="text-xs text-parchment/60">Φόρτωση...</div>
                )}
              </div>
              {weather && weather.daily.length > 0 && (
                <div className="mt-3 pt-3 border-t border-white/10">
                  <div className="flex items-center justify-between text-[11px] text-parchment/70 gap-2">
                    {weather.daily.slice(0, 4).map((d, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <span className="text-parchment/55">{d.day}</span>
                        <span className="text-sm my-0.5">{d.icon}</span>
                        <span className="font-semibold text-white">
                          {d.max}°/{d.min}°
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-parchment/55">
                    <span className="inline-flex items-center gap-1.5">
                      <span>
                        Ενημ.{' '}
                        {new Date(weather.updatedAt).toLocaleTimeString('el-GR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      {onRefreshWeather && (
                        <button
                          type="button"
                          onClick={onRefreshWeather}
                          aria-label="Ανανέωση καιρού"
                          title="Ανανέωση καιρού"
                          className="p-0.5 rounded hover:text-gold-300 transition-colors"
                        >
                          <RefreshCw
                            className={`w-3 h-3 ${weatherRefreshing ? 'animate-spin text-gold-300' : ''}`}
                          />
                        </button>
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Wind className="w-3 h-3" />
                      {weather.wind} km/h
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick-Access Tiles (6 symmetrical cards: 2x3 mobile, 3x2 tablet/desktop) */}
          <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <Compass className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">Χάρτης Δάφνου</div>
              <div className="text-xs text-parchment/65 mt-0.5">{MAP_POIS.length} σημεία GPS</div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('newspaper')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <Newspaper className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">Εφημερίδα</div>
              <div className="text-xs text-parchment/65 mt-0.5">
                {issuesCount ?? NEWSPAPER_ISSUES.length} τεύχη PDF
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('archive', 'history')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">Ιστορία</div>
              <div className="text-xs text-parchment/65 mt-0.5">Βοστινίτσα · 1760</div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('archive', 'photos')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <Images className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">Φωτοθήκη</div>
              <div className="text-xs text-parchment/65 mt-0.5">{photosCount ?? 74} φωτογραφίες</div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('archive', 'videos')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <Film className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">Βίντεο</div>
              <div className="text-xs text-parchment/65 mt-0.5">{videosCount ?? VIDEOS.length} αφιερώματα</div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('association')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <Users className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">Ο Σύλλογος</div>
              <div className="text-xs text-parchment/65 mt-0.5">Δ.Σ. & Επικοινωνία</div>
            </button>
          </div>
        </div>
      </section>

      <QuickActions isStandalone={isStandalone} onOpenQrModal={onOpenQrModal} onToast={onToast} />

      {/* Latest Announcements (Live Blogger Sync + Integrated Calendar Reminders) */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
          <div className="text-center lg:text-left">
            <h2 className="font-heritage text-2xl sm:text-3xl font-bold text-white">
              Ανακοινώσεις & Νέα
            </h2>
            <p className="text-sm text-parchment/65 mt-0.5 max-w-2xl mx-auto lg:mx-0">
              Ενημερώνονται αυτόματα από το επίσημο ιστολόγιο της Ένωσης, με προσθήκη εκδηλώσεων στο
              ημερολόγιο.
            </p>
          </div>

          <div className="relative w-full max-w-md mx-auto lg:mx-0 lg:w-64">
            <Search className="w-4 h-4 text-parchment/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Αναζήτηση νέων..."
              className="w-full rounded-xl border border-white/15 bg-charcoal pl-9 pr-3 py-2 text-sm text-white placeholder:text-parchment/45 focus:outline-none focus:border-gold-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPosts.map((post) => {
            const detectedEv = eventByPostId.get(post.id);
            return (
              <article
                key={post.id}
                onClick={() => openPost(post)}
                className="cursor-pointer group flex flex-col justify-between rounded-2xl border border-white/10 bg-charcoal hover:border-gold-500/45 overflow-hidden transition-all shadow-lg"
              >
                <div>
                  {post.image && (
                    <div className="block w-full h-52 overflow-hidden bg-obsidian p-2">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-contain rounded-xl group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-gold-400">
                        {formatGreekDate(post.date)}
                      </span>
                      {detectedEv && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/15 border border-gold-500/35 px-2.5 py-0.5 text-[11px] font-bold text-gold-300">
                          <CalendarPlus className="w-3 h-3" />
                          {detectedEv.label}
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-lg text-white leading-snug group-hover:text-gold-300 transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-parchment/75 line-clamp-3 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 pt-2 flex items-center justify-between gap-2 border-t border-white/5">
                  <span className="text-xs font-bold text-gold-300 group-hover:text-gold-200 transition-colors">
                    Ανάγνωση στην εφαρμογή →
                  </span>
                  <div className="flex items-center gap-1.5">
                    {detectedEv && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickSaveEvent(post, detectedEv);
                        }}
                        title="Προσθήκη στο Ημερολόγιο (.ics)"
                        aria-label="Προσθήκη στο Ημερολόγιο"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gold-500/35 bg-gold-500/10 hover:bg-gold-500/25 text-gold-300 text-[11px] font-bold transition-colors"
                      >
                        <CalendarPlus className="w-3.5 h-3.5" />
                        <span>Ημερολόγιο</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSharePost(post);
                      }}
                      aria-label="Κοινοποίηση"
                      className="p-2 rounded-lg bg-white/5 hover:bg-gold-500/20 text-parchment/75 hover:text-gold-300 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {!searchQuery.trim() && posts.length > 8 && (
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllPosts((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-gold-500/35 bg-charcoal hover:bg-gold-500/15 px-5 py-2.5 text-sm font-semibold text-gold-300 transition-colors"
            >
              {showAllPosts
                ? 'Εμφάνιση λιγότερων'
                : `Προβολή όλων των ανακοινώσεων (${posts.length})`}
            </button>
          </div>
        )}
      </section>

      {/* Full In-App Announcement Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gold-500/40 bg-charcoal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-2 px-5 py-3.5 bg-charcoal/95 backdrop-blur border-b border-white/10">
              <div className="text-xs font-bold text-gold-400 truncate">
                {formatGreekDate(selectedPost.date)}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (selectedEvent && !showCalPicker) {
                      handleQuickSaveEvent(selectedPost, selectedEvent);
                    } else {
                      setShowCalPicker((v) => !v);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-gold-500/35 bg-gold-500/15 hover:bg-gold-500/25 px-3 py-1.5 text-xs font-bold text-gold-300 transition-colors"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  <span>Ημερολόγιο</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSharePost(selectedPost)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-gold-500/20 px-3 py-1.5 text-xs font-bold text-gold-300 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Κοινοποίηση</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Κλείσιμο"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              <h3 className="font-heritage text-2xl sm:text-3xl font-bold text-white leading-tight">
                {selectedPost.title}
              </h3>

              {/* Detected Event Strip (auto-extracted from announcement) */}
              {selectedEvent && !showCalPicker && (
                <div className="rounded-2xl border border-gold-500/35 bg-gradient-to-r from-gold-500/15 via-gold-500/5 to-transparent p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-gold-500/20 text-gold-300 flex items-center justify-center shrink-0">
                      <CalendarPlus className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
                        Ημερομηνία Εκδήλωσης
                      </div>
                      <div className="text-sm font-bold text-white truncate">
                        {selectedEvent.label}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleQuickSaveEvent(selectedPost, selectedEvent)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs px-3.5 py-2 transition-colors"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      Προσθήκη στο Ημερολόγιο
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCalPicker(true)}
                      className="rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-semibold text-parchment/80 px-3 py-2 transition-colors"
                    >
                      Αλλαγή
                    </button>
                  </div>
                </div>
              )}

              {/* Custom Date/Time Reminder Picker (for any announcement) */}
              {showCalPicker && (
                <div className="rounded-2xl border border-gold-500/40 bg-obsidian/80 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-gold-400 flex items-center gap-1.5">
                      <CalendarPlus className="w-4 h-4" />
                      Αποθήκευση Υπενθύμισης στο Ημερολόγιο (.ics)
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowCalPicker(false)}
                      className="text-xs text-parchment/60 hover:text-white"
                    >
                      Κλείσιμο
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[11px] text-parchment/65 mb-1">Ημερομηνία</label>
                      <input
                        type="date"
                        value={customCalDate}
                        onChange={(e) => setCustomCalDate(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-parchment/65 mb-1">
                        Ώρα (προαιρετικά)
                      </label>
                      <input
                        type="time"
                        value={customCalTime}
                        onChange={(e) => setCustomCalTime(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-charcoal px-3 py-2 text-sm text-white focus:outline-none focus:border-gold-400"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() => handleSaveCustomCalendar(selectedPost)}
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-extrabold text-xs py-2.5 px-3 transition-colors"
                      >
                        <CalendarPlus className="w-4 h-4" />
                        Αποθήκευση (.ics)
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Render full sanitized article HTML inside the app */}
              {selectedPost.contentHtml ? (
                <div
                  className="dafnos-article-body"
                  dangerouslySetInnerHTML={{ __html: selectedPost.contentHtml }}
                />
              ) : (
                <>
                  {selectedPost.image && (
                    <img
                      src={selectedPost.image}
                      alt={selectedPost.title}
                      className="w-full max-h-[480px] object-contain rounded-2xl bg-obsidian"
                    />
                  )}
                  <p className="text-sm sm:text-base text-parchment/85 leading-relaxed whitespace-pre-line">
                    {selectedPost.summary}
                  </p>
                </>
              )}

              {/* Embedded In-App PDF Reader if post links/embeds a Google Drive PDF (e.g. Φύλλο 94/95) */}
              {selectedPost.drivePdfIds && selectedPost.drivePdfIds.length > 0 && (
                <div className="space-y-4 pt-2">
                  {selectedPost.drivePdfIds.map((fileId) => (
                    <div
                      key={fileId}
                      className="rounded-2xl border border-gold-500/35 bg-obsidian overflow-hidden"
                    >
                      <iframe
                        src={`https://drive.google.com/file/d/${fileId}/preview`}
                        title="Προβολή PDF"
                        className="w-full h-[520px] border-0"
                        allow="autoplay"
                      />
                      <div className="p-3 border-t border-white/10 flex justify-end">
                        <a
                          href={`https://drive.google.com/uc?export=download&id=${fileId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-bold text-xs px-4 py-2 transition-colors"
                        >
                          Λήψη αρχείου PDF
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-bold text-xs sm:text-sm px-4 py-2.5 transition-colors"
                  >
                    ← Επιστροφή στις ανακοινώσεις
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSharePost(selectedPost)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-gold-500/40 bg-gold-500/10 hover:bg-gold-500/20 text-gold-300 font-bold text-xs sm:text-sm px-4 py-2.5 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    Διάδωσε (FB · Messenger · Viber · IG)
                  </button>
                </div>
                <a
                  href={selectedPost.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-parchment/55 hover:text-gold-300 transition-colors"
                >
                  Πηγή
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <SharePostModal
        post={sharePost}
        eventInfo={sharePost ? eventByPostId.get(sharePost.id) : undefined}
        onClose={() => setSharePost(null)}
        onToast={onToast}
      />
    </div>
  );
};
