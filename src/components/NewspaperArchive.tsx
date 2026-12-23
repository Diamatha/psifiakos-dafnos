import React, { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Download,
  ExternalLink,
  Eye,
  FolderOpen,
  Newspaper,
  Search,
  X,
} from 'lucide-react';
import {
  NEWSPAPER_FOLDER_URL,
  NEWSPAPER_ISSUES,
  NewspaperIssue,
} from '../data/villageData';

interface NewspaperArchiveProps {
  lang: 'el' | 'en';
}

const RANGES = [
  { id: 'ALL', label: 'Όλα (56)', min: 0, max: 999 },
  { id: '90-95', label: 'Τεύχη 90–95', min: 90, max: 95 },
  { id: '80-89', label: 'Τεύχη 80–89', min: 80, max: 89 },
  { id: '70-79', label: 'Τεύχη 70–79', min: 70, max: 79 },
  { id: '60-69', label: 'Τεύχη 60–69', min: 60, max: 69 },
  { id: '50-59', label: 'Τεύχη 50–59', min: 50, max: 59 },
  { id: '40-49', label: 'Τεύχη 40–49', min: 40, max: 49 },
];

export const NewspaperArchive: React.FC<NewspaperArchiveProps> = ({ lang }) => {
  const [range, setRange] = useState('ALL');
  const [query, setQuery] = useState('');
  const [asc, setAsc] = useState(false);
  const [previewIssue, setPreviewIssue] = useState<NewspaperIssue | null>(null);

  const filtered = useMemo(() => {
    const r = RANGES.find((x) => x.id === range) || RANGES[0];
    const q = query.trim().toLowerCase();
    const list = NEWSPAPER_ISSUES.filter((item) => {
      const inRange = item.num >= r.min && item.num <= r.max;
      const inQuery =
        !q ||
        String(item.num).includes(q) ||
        item.title.toLowerCase().includes(q) ||
        (item.period || '').toLowerCase().includes(q);
      return inRange && inQuery;
    });
    return asc ? [...list].sort((a, b) => a.num - b.num) : [...list].sort((a, b) => b.num - a.num);
  }, [range, query, asc]);

  return (
    <div className="space-y-6 pb-6">
      {/* Header */}
      <div className="rounded-3xl border border-gold-500/30 bg-gradient-to-br from-charcoal to-obsidian p-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              {lang === 'el' ? 'Ψηφιακή Βιβλιοθήκη Τύπου' : 'Digital Press Archive'}
            </div>
            <h1 className="font-heritage text-3xl sm:text-4xl font-bold text-white mt-1">
              {lang === 'el' ? 'Εφημερίδα «Ο Δάφνος»' : 'Newspaper "O Dafnos"'}
            </h1>
            <p className="text-sm text-parchment/75 mt-1 max-w-2xl">
              {lang === 'el'
                ? 'Όλα τα 56 ψηφιοποιημένα φύλλα (Τεύχη 40 έως 95) της εφημερίδας της Ένωσης Δαφναίων Δωρίδας, με άμεση ανάγνωση και λήψη PDF.'
                : 'All 56 digitized issues (Issues 40 to 95) of the Association newspaper, with instant in-app PDF reading and download.'}
            </p>
          </div>
          <a
            href={NEWSPAPER_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl border border-gold-500/40 bg-gold-500/15 hover:bg-gold-500/25 px-4 py-2.5 text-xs font-bold text-gold-300 transition-colors"
          >
            <FolderOpen className="w-4 h-4" />
            {lang === 'el' ? 'Πλήρης Φάκελος Αρχείου' : 'Full Archive Folder'}
          </a>
        </div>

        {/* Search + Sort + Filter Chips */}
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-parchment/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'el' ? 'Αναζήτηση αριθμού τεύχους (π.χ. 95, 72)...' : 'Search issue number (e.g. 95)...'}
              className="w-full rounded-xl border border-white/15 bg-obsidian pl-9 pr-3 py-2 text-sm text-white placeholder:text-parchment/45 focus:outline-none focus:border-gold-400"
            />
          </div>
          <button
            type="button"
            onClick={() => setAsc((v) => !v)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2 text-xs font-bold text-parchment transition-colors"
          >
            <ArrowUpDown className="w-4 h-4 text-gold-400" />
            {asc
              ? lang === 'el'
                ? 'Παλαιότερα πρώτα (40 → 95)'
                : 'Oldest first'
              : lang === 'el'
              ? 'Νεότερα πρώτα (95 → 40)'
              : 'Newest first'}
          </button>
        </div>

        <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
          {RANGES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRange(r.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                range === r.id
                  ? 'bg-gold-500 text-obsidian border-gold-400 font-bold'
                  : 'bg-white/5 text-parchment/80 border-white/15 hover:border-gold-500/40'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Issues Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((issue) => (
          <div
            key={issue.num}
            className={`rounded-2xl border p-4 flex flex-col justify-between gap-4 transition-all ${
              issue.num === 95
                ? 'border-gold-400/60 bg-gradient-to-br from-gold-500/15 via-charcoal to-charcoal shadow-xl'
                : 'border-white/10 bg-charcoal hover:border-gold-500/40'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-14 shrink-0 rounded-xl bg-obsidian border border-gold-500/35 flex flex-col items-center justify-center">
                <Newspaper className="w-4 h-4 text-gold-400 mb-0.5" />
                <span className="text-xs font-extrabold text-white">#{issue.num}</span>
              </div>
              <div className="min-w-0">
                {issue.num === 95 && (
                  <span className="inline-block rounded-full bg-gold-500 text-obsidian text-[10px] font-extrabold uppercase px-2 py-0.5 mb-1">
                    {lang === 'el' ? 'Νέο Τεύχος' : 'Latest Issue'}
                  </span>
                )}
                <h3 className="font-bold text-base text-white truncate">{issue.title}</h3>
                <p className="text-xs text-parchment/65 mt-0.5">
                  {issue.period || (lang === 'el' ? 'Ψηφιοποιημένο αρχείο PDF' : 'Digitized PDF issue')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPreviewIssue(issue)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-obsidian font-bold text-xs py-2.5 px-3 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                {lang === 'el' ? 'Ανάγνωση' : 'Read'}
              </button>
              <a
                href={`https://drive.google.com/uc?export=download&id=${issue.driveId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-500/35 bg-white/5 hover:bg-gold-500/15 text-gold-300 font-bold text-xs py-2.5 px-3 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                {lang === 'el' ? 'Λήψη PDF' : 'Download'}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* In-App PDF Reader Modal */}
      {previewIssue && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setPreviewIssue(null)}
        >
          <div
            className="w-full max-w-4xl h-[88vh] flex flex-col rounded-3xl border border-gold-500/40 bg-charcoal overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
              <div>
                <h3 className="font-bold text-white text-sm sm:text-base">
                  {previewIssue.title}
                </h3>
                {previewIssue.period && (
                  <p className="text-xs text-gold-400">{previewIssue.period}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`https://drive.google.com/file/d/${previewIssue.driveId}/view?usp=sharing`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{lang === 'el' ? 'Νέα καρτέλα' : 'New tab'}</span>
                </a>
                <a
                  href={`https://drive.google.com/uc?export=download&id=${previewIssue.driveId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 hover:bg-gold-400 px-3 py-1.5 text-xs font-bold text-obsidian"
                >
                  <Download className="w-3.5 h-3.5" />
                  PDF
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewIssue(null)}
                  aria-label="Κλείσιμο"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={`https://drive.google.com/file/d/${previewIssue.driveId}/preview`}
              title={previewIssue.title}
              className="w-full flex-1 bg-obsidian border-0"
              allow="autoplay"
            />
          </div>
        </div>
      )}
    </div>
  );
};
