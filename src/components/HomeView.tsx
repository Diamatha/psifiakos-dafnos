import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Compass,
  ExternalLink,
  Film,
  Images,
  MapPin,
  Newspaper,
  Search,
  Share2,
  Sparkles,
  Users,
  Wind,
  X,
  BookOpen,
} from 'lucide-react';
import crestImg from '../assets/crest.png';
import {
  ANNUAL_EVENTS,
  BlogPost,
  HERO_COVER_IMAGE,
  MAP_POIS,
  NEWSPAPER_ISSUES,
  VIDEOS,
} from '../data/villageData';
import {
  downloadIcsEvent,
  formatGreekDate,
  LiveWeather,
  shareContent,
} from '../utils/liveData';

export type TabKey = 'home' | 'map' | 'newspaper' | 'archive' | 'association';

interface HomeViewProps {
  lang: 'el' | 'en';
  posts: BlogPost[];
  isLiveSynced: boolean;
  weather: LiveWeather | null;
  onNavigate: (tab: TabKey, subTab?: 'history' | 'photos' | 'videos') => void;
  onToast: (msg: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  posts,
  isLiveSynced,
  weather,
  onNavigate,
  onToast,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [showAllPosts, setShowAllPosts] = useState(false);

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

  const handleSharePost = async (post: BlogPost) => {
    const result = await shareContent(post.title, post.summary, post.url);
    onToast(
      result === 'copied'
        ? lang === 'el'
          ? 'Ο σύνδεσμος αντιγράφηκε!'
          : 'Link copied!'
        : lang === 'el'
        ? 'Έτοιμο για κοινοποίηση!'
        : 'Shared!'
    );
  };

  return (
    <div className="space-y-8 pb-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-gold-500/30 bg-charcoal shadow-2xl">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 scale-105"
          style={{ backgroundImage: `url(${HERO_COVER_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/45" />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              <img
                src={crestImg}
                alt="Ένωση Δαφναίων Δωρίδας 1935"
                className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full ring-2 ring-gold-500/60 shadow-xl bg-obsidian/70 p-1"
              />
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-400 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {lang === 'el' ? 'Ψηφιακός Δάφνος · Από το 1935' : 'Digital Dafnos · Est. 1935'}
                </div>
                <h1 className="font-heritage text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {lang === 'el'
                    ? 'Ένωση Δαφναίων Δωρίδας 1935'
                    : 'Association of Dafnaioi of Dorida 1935'}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-parchment/80 max-w-2xl leading-relaxed">
                  {lang === 'el'
                    ? 'Η ιστορία, ο χάρτης, οι εφημερίδες, οι φωτογραφίες και τα νέα του Δάφνου (πρώην Βοστινίτσα) στα 1.050 μ. των Βαρδουσίων — πάντα στο κινητό σου.'
                    : 'History, interactive village map, 56 digitized newspaper issues, photography, and live news of Dafnos (Vostinitsa) at 1,050m in Mount Vardousia.'}
                </p>
              </div>
            </div>

            {/* Live Weather Pill */}
            <div className="shrink-0 rounded-2xl border border-gold-500/30 bg-obsidian/75 backdrop-blur-md p-4 min-w-[230px]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-gold-400">
                    {lang === 'el' ? 'Καιρός στον Δάφνο' : 'Dafnos Weather'}
                  </div>
                  <div className="text-xs text-parchment/60 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-gold-500" />
                    {lang === 'el' ? 'Βαρδούσια · 1.050μ' : 'Vardousia · 1,050m'}
                  </div>
                </div>
                {weather ? (
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-white flex items-center gap-1.5">
                      <span>{weather.icon}</span>
                      <span>{weather.temp}°C</span>
                    </div>
                    <div className="text-xs text-parchment/75">
                      {lang === 'el' ? weather.labelEl : weather.labelEn}
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-parchment/60">
                    {lang === 'el' ? 'Φόρτωση...' : 'Loading...'}
                  </div>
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
                  <div className="mt-2 flex items-center justify-end gap-1 text-[11px] text-parchment/55">
                    <Wind className="w-3 h-3" />
                    {weather.wind} km/h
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
              <div className="font-bold text-sm text-white">
                {lang === 'el' ? 'Χάρτης Δάφνου' : 'Village Map'}
              </div>
              <div className="text-xs text-parchment/65 mt-0.5">
                {MAP_POIS.length} {lang === 'el' ? 'σημεία GPS' : 'GPS landmarks'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('newspaper')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <Newspaper className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">
                {lang === 'el' ? 'Εφημερίδα' : 'Newspaper'}
              </div>
              <div className="text-xs text-parchment/65 mt-0.5">
                {NEWSPAPER_ISSUES.length} {lang === 'el' ? 'τεύχη PDF' : 'PDF issues'}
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
              <div className="font-bold text-sm text-white">
                {lang === 'el' ? 'Ιστορία' : 'History'}
              </div>
              <div className="text-xs text-parchment/65 mt-0.5">
                {lang === 'el' ? 'Βοστινίτσα · 1760' : 'Vostinitsa · 1760'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('archive', 'photos')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <Images className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">
                {lang === 'el' ? 'Φωτοθήκη' : 'Photos'}
              </div>
              <div className="text-xs text-parchment/65 mt-0.5">
                {lang === 'el' ? '74 φωτογραφίες' : '74 village photos'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('archive', 'videos')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <Film className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">
                {lang === 'el' ? 'Βίντεο' : 'Videos'}
              </div>
              <div className="text-xs text-parchment/65 mt-0.5">
                {VIDEOS.length} {lang === 'el' ? 'αφιερώματα' : 'films (1988–2025)'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('association')}
              className="group text-left rounded-2xl border border-gold-500/25 bg-white/[0.05] hover:bg-gold-500/15 hover:border-gold-400/60 p-4 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                <Users className="w-5 h-5" />
              </div>
              <div className="font-bold text-sm text-white">
                {lang === 'el' ? 'Ο Σύλλογος' : 'Association'}
              </div>
              <div className="text-xs text-parchment/65 mt-0.5">
                {lang === 'el' ? 'Δ.Σ. & Επικοινωνία' : 'Board & Contact'}
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Latest Announcements (Live Blogger Sync) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-heritage text-2xl sm:text-3xl font-bold text-white">
                {lang === 'el' ? 'Ανακοινώσεις & Νέα' : 'News & Announcements'}
              </h2>
              {isLiveSynced && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {lang === 'el' ? 'Ζωντανή σύνδεση' : 'Live sync'}
                </span>
              )}
            </div>
            <p className="text-sm text-parchment/65 mt-0.5">
              {lang === 'el'
                ? 'Ενημερώνονται αυτόματα από το επίσημο ιστολόγιο της Ένωσης.'
                : 'Automatically synced with the official association blog.'}
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-parchment/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'el' ? 'Αναζήτηση νέων...' : 'Search news...'}
              className="w-full rounded-xl border border-white/15 bg-charcoal pl-9 pr-3 py-2 text-sm text-white placeholder:text-parchment/45 focus:outline-none focus:border-gold-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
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
                  <div className="text-xs font-semibold text-gold-400 mb-1.5">
                    {formatGreekDate(post.date, lang)}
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
                  {lang === 'el' ? 'Ανάγνωση στην εφαρμογή →' : 'Read in app →'}
                </span>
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
            </article>
          ))}
        </div>

        {!searchQuery.trim() && posts.length > 8 && (
          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllPosts((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-gold-500/35 bg-charcoal hover:bg-gold-500/15 px-5 py-2.5 text-sm font-semibold text-gold-300 transition-colors"
            >
              {showAllPosts
                ? lang === 'el'
                  ? 'Εμφάνιση λιγότερων'
                  : 'Show fewer'
                : lang === 'el'
                ? `Προβολή όλων των ανακοινώσεων (${posts.length})`
                : `Show all announcements (${posts.length})`}
            </button>
          </div>
        )}
      </section>

      {/* Annual Customs & Gatherings Calendar */}
      <section className="space-y-4">
        <div>
          <h2 className="font-heritage text-2xl sm:text-3xl font-bold text-white">
            {lang === 'el' ? 'Ετήσιο Ημερολόγιο Εκδηλώσεων & Εθίμων' : 'Annual Events & Traditions'}
          </h2>
          <p className="text-sm text-parchment/65 mt-0.5">
            {lang === 'el'
              ? 'Τα καθιερωμένα ραντεβού των Δαφναίων — αποθήκευσε υπενθύμιση στο ημερολόγιο του κινητού σου.'
              : 'Traditional gatherings of Dafnaioi — add a reminder directly to your phone calendar.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ANNUAL_EVENTS.map((ev) => (
            <div
              key={ev.id}
              className="rounded-2xl border border-gold-500/20 bg-gradient-to-br from-charcoal to-obsidian p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/15 border border-gold-500/30 px-2.5 py-0.5 text-xs font-bold text-gold-300">
                    <Calendar className="w-3.5 h-3.5" />
                    {ev.monthLabel}
                  </span>
                  <span className="text-xs text-parchment/55">
                    {lang === 'el' ? ev.season : ev.seasonEn}
                  </span>
                </div>
                <h3 className="font-bold text-base sm:text-lg text-white">
                  {lang === 'el' ? ev.title : ev.titleEn}
                </h3>
                <div className="text-xs text-gold-400/90 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  {ev.location}
                </div>
                <p className="mt-2 text-sm text-parchment/75 leading-relaxed">
                  {lang === 'el' ? ev.desc : ev.descEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  downloadIcsEvent(ev.title, ev.location, ev.desc, ev.icsMonth, ev.icsDay);
                  onToast(
                    lang === 'el'
                      ? 'Κατέβηκε το αρχείο ημερολογίου (.ics)!'
                      : 'Calendar event (.ics) downloaded!'
                  );
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-gold-500/35 bg-white/[0.04] hover:bg-gold-500/20 py-2.5 px-3 text-xs font-bold text-gold-300 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                {lang === 'el' ? 'Προσθήκη στο Ημερολόγιο (.ics)' : 'Add to Calendar (.ics)'}
              </button>
            </div>
          ))}
        </div>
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
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-3.5 bg-charcoal/95 backdrop-blur border-b border-white/10">
              <div className="text-xs font-bold text-gold-400">
                {formatGreekDate(selectedPost.date, lang)}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSharePost(selectedPost)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-gold-500/20 px-3 py-1.5 text-xs font-bold text-gold-300 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  {lang === 'el' ? 'Κοινοποίηση' : 'Share'}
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
                          {lang === 'el' ? 'Λήψη αρχείου PDF' : 'Download PDF'}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  className="rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-bold text-xs sm:text-sm px-5 py-2.5 transition-colors"
                >
                  {lang === 'el' ? '← Επιστροφή στις ανακοινώσεις' : '← Back to news'}
                </button>
                <a
                  href={selectedPost.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-parchment/55 hover:text-gold-300 transition-colors"
                >
                  {lang === 'el' ? 'Πηγή' : 'Source'}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
