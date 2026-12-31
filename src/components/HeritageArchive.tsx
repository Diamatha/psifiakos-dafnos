import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Film,
  Headphones,
  Images,
  Play,
  X,
} from 'lucide-react';
import {
  HISTORY_SECTIONS,
  HISTORY_TIMELINE,
  MAP_POIS,
  ORAL_TESTIMONIES,
  PHOTO_ARCHIVE_SCRIPT_URL,
  VIDEOS,
  VideoItem,
} from '../data/villageData';

interface HeritageArchiveProps {
  lang: 'el' | 'en';
  initialSubTab?: 'history' | 'photos' | 'videos';
}

interface GalleryPhoto {
  url: string;
  title: string;
  category: string;
}

export const HeritageArchive: React.FC<HeritageArchiveProps> = ({
  lang,
  initialSubTab = 'history',
}) => {
  const [subTab, setSubTab] = useState<'history' | 'photos' | 'videos'>(initialSubTab);
  const [photoCat, setPhotoCat] = useState('ALL');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  React.useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  const allPhotos: GalleryPhoto[] = useMemo(() => {
    const items: GalleryPhoto[] = [];
    const seen = new Set<string>();
    MAP_POIS.forEach((poi) => {
      poi.images.forEach((url) => {
        if (!seen.has(url)) {
          seen.add(url);
          items.push({ url, title: poi.name, category: poi.category });
        }
      });
    });
    return items;
  }, []);

  const photoCategories = useMemo(() => {
    return Array.from(new Set(allPhotos.map((p) => p.category)));
  }, [allPhotos]);

  const visiblePhotos = useMemo(() => {
    return photoCat === 'ALL' ? allPhotos : allPhotos.filter((p) => p.category === photoCat);
  }, [allPhotos, photoCat]);

  return (
    <div className="space-y-6 pb-6">
      {/* Sub-tab Switcher */}
      <div className="rounded-3xl border border-gold-500/30 bg-gradient-to-br from-charcoal to-obsidian p-5 sm:p-6">
        <div className="text-center lg:text-left">
          <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
            Ψηφιακή Μνήμη του Δάφνου
          </div>
          <h1 className="font-heritage text-[1.55rem] sm:text-3xl lg:text-4xl font-bold text-white leading-tight mt-1.5">
            Ιστορία, Φωτοθήκη &amp; Βίντεο
          </h1>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-obsidian border border-white/10">
          <button
            type="button"
            onClick={() => setSubTab('history')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl py-2.5 px-2 sm:px-3 text-[11px] sm:text-sm font-bold leading-tight text-center transition-all ${
              subTab === 'history'
                ? 'bg-gold-500 text-obsidian shadow'
                : 'text-parchment/75 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Ιστορία</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('photos')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl py-2.5 px-2 sm:px-3 text-[11px] sm:text-sm font-bold leading-tight text-center transition-all ${
              subTab === 'photos'
                ? 'bg-gold-500 text-obsidian shadow'
                : 'text-parchment/75 hover:text-white'
            }`}
          >
            <Images className="w-4 h-4 shrink-0" />
            <span>Φωτοθήκη ({allPhotos.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('videos')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-xl py-2.5 px-2 sm:px-3 text-[11px] sm:text-sm font-bold leading-tight text-center transition-all ${
              subTab === 'videos'
                ? 'bg-gold-500 text-obsidian shadow'
                : 'text-parchment/75 hover:text-white'
            }`}
          >
            <Film className="w-4 h-4 shrink-0" />
            <span>Βίντεο ({VIDEOS.length})</span>
          </button>
        </div>
      </div>

      {/* HISTORY TAB */}
      {subTab === 'history' && (
        <div className="space-y-6">
          {/* Timeline Ribbon */}
          <div className="rounded-3xl border border-gold-500/25 bg-charcoal p-5 overflow-x-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-gold-400 mb-4">
              {lang === 'el' ? 'Χρονολόγιο Δάφνου (Βοστινίτσας)' : 'Village Timeline'}
            </div>
            <div className="flex items-stretch gap-3 min-w-[640px]">
              {HISTORY_TIMELINE.map((t) => (
                <div
                  key={t.year}
                  className="flex-1 rounded-2xl border border-gold-500/25 bg-obsidian/70 p-3.5"
                >
                  <div className="font-heritage text-xl font-bold text-gold-400">{t.year}</div>
                  <div className="text-xs text-parchment/85 mt-1 leading-snug">
                    {lang === 'el' ? t.label : t.labelEn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Oral Testimonies (Istorima) */}
          <section className="rounded-3xl border border-gold-500/35 bg-gradient-to-br from-charcoal to-obsidian p-5 sm:p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
                <Headphones className="w-4 h-4" />
                <span>
                  {lang === 'el'
                    ? 'Προφορικές Μαρτυρίες · Αρχείο Istorima'
                    : 'Oral Testimonies · Istorima Archive'}
                </span>
              </div>
              <span className="rounded-full bg-gold-500/15 border border-gold-500/30 px-2.5 py-0.5 text-[11px] font-bold text-gold-300">
                🎙️ Ηχητικό Τεκμήριο
              </span>
            </div>

            <div className="space-y-4">
              {ORAL_TESTIMONIES.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-obsidian/70 p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gold-300/90 font-semibold">
                    <span>Αφήγηση: {item.narrator}</span>
                    <span className="text-white/30">•</span>
                    <span>{item.origin}</span>
                    <span className="text-white/30">•</span>
                    <span>Διάρκεια {item.duration}</span>
                  </div>

                  <h3 className="font-heritage text-xl sm:text-2xl font-bold text-white mt-1.5 leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-parchment/85 leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="mt-4 rounded-xl bg-charcoal/90 border border-white/10 p-3">
                    <div className="text-[11px] font-semibold text-parchment/70 mb-1.5">
                      Ακούστε τη μαρτυρία απευθείας εδώ:
                    </div>
                    <audio
                      controls
                      preload="metadata"
                      src={item.audioUrl}
                      className="w-full h-10"
                    >
                      Ο browser δεν υποστηρίζει αναπαραγωγή ήχου.
                    </audio>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveVideo({
                          title: item.title,
                          youtubeId: item.youtubeId,
                          url: `https://youtu.be/${item.youtubeId}`,
                          desc: item.summary,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-bold text-xs px-3.5 py-2 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Προβολή σε Βίντεο (YouTube)</span>
                    </button>
                    <a
                      href={item.archiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-xs px-3.5 py-2 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-gold-300" />
                      <span>Απομαγνητοφώνηση ({item.archiveCode})</span>
                    </a>
                    <a
                      href={item.istorimaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-parchment/85 font-semibold text-xs px-3.5 py-2 transition-colors"
                    >
                      <span>Istorima</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="mt-3 text-[11px] text-parchment/60">
                    Έρευνα πεδίου: {item.researcher} · Ψηφιακή διάσωση προφορικών ιστοριών Istorima
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Editorial Chapters */}
          <div className="space-y-5">
            {HISTORY_SECTIONS.map((sec) => (
              <article
                key={sec.id}
                className="rounded-3xl border border-white/10 bg-charcoal overflow-hidden shadow-lg"
              >
                {sec.image && (
                  <figure className="relative">
                    <img
                      src={sec.image}
                      alt={sec.heading}
                      loading="lazy"
                      className="w-full max-h-[380px] object-cover"
                    />
                    {sec.caption && (
                      <figcaption className="px-5 py-2.5 bg-obsidian/80 text-xs text-parchment/75 border-b border-white/10">
                        {sec.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
                <div className="p-6">
                  <h2 className="font-heritage text-2xl sm:text-3xl font-bold text-gold-300">
                    {lang === 'el' ? sec.heading : sec.headingEn}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-parchment/85 leading-relaxed whitespace-pre-line">
                    {sec.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* PHOTOS TAB */}
      {subTab === 'photos' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setPhotoCat('ALL')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors ${
                  photoCat === 'ALL'
                    ? 'bg-gold-500 text-obsidian border-gold-400'
                    : 'bg-white/5 text-parchment/80 border-white/15 hover:border-gold-500/40'
                }`}
              >
                {lang === 'el' ? `Όλες (${allPhotos.length})` : `All (${allPhotos.length})`}
              </button>
              {photoCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setPhotoCat(c)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                    photoCat === c
                      ? 'bg-gold-500 text-obsidian border-gold-400 font-bold'
                      : 'bg-white/5 text-parchment/80 border-white/15 hover:border-gold-500/40'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <a
              href={PHOTO_ARCHIVE_SCRIPT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold-500/40 bg-gold-500/15 hover:bg-gold-500/25 px-3.5 py-2 text-xs font-bold text-gold-300 transition-colors"
            >
              {lang === 'el' ? 'Πλήρες Φωτογραφικό Αρχείο' : 'Full Photo Archive'}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.url}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 hover:border-gold-400/60 bg-charcoal"
              >
                <img
                  src={photo.url}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 text-left">
                  <div className="text-xs font-bold text-white truncate">{photo.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* VIDEOS TAB */}
      {subTab === 'videos' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {VIDEOS.map((vid) => (
            <div
              key={vid.youtubeId}
              className="group rounded-2xl border border-white/10 hover:border-gold-500/50 bg-charcoal overflow-hidden shadow-lg flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="relative block w-full aspect-video bg-obsidian overflow-hidden"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                    alt={vid.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 flex items-center justify-center transition-colors">
                    <div className="w-14 h-14 rounded-full bg-gold-500/95 text-obsidian flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 ml-0.5 fill-current" />
                    </div>
                  </div>
                </button>
                <div className="p-4">
                  <h3 className="font-bold text-base text-white leading-snug">{vid.title}</h3>
                  {vid.desc && (
                    <p className="mt-1.5 text-xs text-parchment/70 leading-relaxed">{vid.desc}</p>
                  )}
                </div>
              </div>
              <div className="px-4 pb-4 pt-2 border-t border-white/5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="text-xs font-bold text-gold-300 hover:text-gold-200"
                >
                  {lang === 'el' ? 'Προβολή βίντεο →' : 'Play video →'}
                </button>
                <a
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-parchment/60 hover:text-gold-300 inline-flex items-center gap-1"
                >
                  YouTube <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Photo Lightbox */}
      {lightboxIdx !== null && visiblePhotos[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Κλείσιμο"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => ((i ?? 0) - 1 + visiblePhotos.length) % visiblePhotos.length);
            }}
            aria-label="Προηγούμενη"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((i) => ((i ?? 0) + 1) % visiblePhotos.length);
            }}
            aria-label="Επόμενη"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={visiblePhotos[lightboxIdx].url}
              alt={visiblePhotos[lightboxIdx].title}
              className="max-h-[78vh] mx-auto rounded-2xl object-contain shadow-2xl"
            />
            <div className="mt-3 text-sm font-bold text-white">
              {visiblePhotos[lightboxIdx].title}{' '}
              <span className="text-gold-400 font-normal">
                · {lightboxIdx + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl border border-gold-500/40 bg-charcoal overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
              <h3 className="font-bold text-white text-sm sm:text-base truncate">
                {activeVideo.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Κλείσιμο"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
