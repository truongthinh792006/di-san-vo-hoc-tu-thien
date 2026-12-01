import React, { useMemo, useState } from 'react';
import {
  Search,
  Maximize2,
  ZoomIn,
  ZoomOut,
  X,
  Image as ImageIcon,
  FileText,
  Video,
  ExternalLink,
} from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { PageHeader } from '../components/PageHeader';
import { VerificationBadge } from '../components/VerificationBadge';
import { SourceCitations } from '../components/SourceCitations';
import { GalleryCategory, MediaItem } from '../types/heritage';

const CATEGORIES: { key: GalleryCategory | 'all'; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'chan-dung', label: 'Ảnh chân dung' },
  { key: 'gia-dinh', label: 'Ảnh gia đình' },
  { key: 'vo-duong', label: 'Ảnh võ đường' },
  { key: 'mon-sinh', label: 'Ảnh môn sinh' },
  { key: 'bang-cap', label: 'Bằng cấp & Chứng nhận' },
  { key: 'sach-tai-lieu', label: 'Sách & Tài liệu' },
  { key: 'video', label: 'Video tư liệu' },
  { key: 'bao-chi', label: 'Báo chí' },
  { key: 'ky-vat', label: 'Kỷ vật' },
];

const ERAS: { key: MediaItem['era'] | 'all'; label: string }[] = [
  { key: 'all', label: 'Mọi thời kỳ' },
  { key: 'truoc-1954', label: 'Trước 1954' },
  { key: '1954-1975', label: '1954 – 1975' },
  { key: '1975-2005', label: '1975 – 2005' },
  { key: 'sau-2005', label: 'Sau 2005' },
];

export const GalleryPage: React.FC = () => {
  const { db } = useHeritage();
  const [category, setCategory] = useState<GalleryCategory | 'all'>('all');
  const [era, setEra] = useState<MediaItem['era'] | 'all'>('all');
  const [query, setQuery] = useState('');
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);
  const [zoom, setZoom] = useState(1);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.gallery
      .filter((g) => category === 'all' || g.category === category)
      .filter((g) => era === 'all' || g.era === era)
      .filter((g) => {
        if (!q) return true;
        return g.title.toLowerCase().includes(q) || g.description.toLowerCase().includes(q);
      });
  }, [db.gallery, category, era, query]);

  const openLightbox = (item: MediaItem) => {
    setLightboxItem(item);
    setZoom(1);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Module 6 • Kho lưu trữ số hóa"
        title="Thư Viện Di Sản"
        subtitle="Lưu trữ hình ảnh chân dung, gia đình, võ đường, môn sinh, bằng cấp, sách tài liệu, video, báo chí và kỷ vật qua các thời kỳ."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Tìm kiếm & Bộ lọc */}
        <div className="bg-parchment-card rounded-xl p-5 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-[#C69C4D] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm kiếm hiện vật, tài liệu, ảnh tư liệu..."
                className="w-full rounded-lg border border-[#C69C4D]/30 bg-[#12100E] pl-9 pr-4 py-2 text-sm text-[#F6F1E7] placeholder:text-[#D8CEBE]/50 focus:border-[#C69C4D] focus:outline-none"
              />
            </div>

            <select
              value={era}
              onChange={(e) => setEra(e.target.value as MediaItem['era'] | 'all')}
              aria-label="Lọc theo thời kỳ"
              className="rounded-lg border border-[#C69C4D]/30 bg-[#12100E] px-3.5 py-2 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
            >
              {ERAS.map((e) => (
                <option key={e.key} value={e.key}>
                  {e.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCategory(c.key)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  category === c.key
                    ? 'bg-[#C69C4D] text-[#12100E]'
                    : 'border border-[#C69C4D]/25 bg-[#12100E] text-[#D8CEBE] hover:border-[#C69C4D]/60'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lưới thư viện */}
        {items.length === 0 ? (
          <div className="bg-parchment-card rounded-xl p-8 text-center text-sm text-[#D8CEBE]">
            Không có tư liệu nào khớp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => {
              const Icon =
                item.mediaType === 'video' ? Video : item.mediaType === 'document' ? FileText : ImageIcon;
              return (
                <article key={item.id} className="bg-parchment-card rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div
                      onClick={() => openLightbox(item)}
                      className="group relative aspect-[16/10] rounded-lg border border-[#C69C4D]/25 bg-[#12100E] overflow-hidden flex items-center justify-center cursor-pointer mb-4"
                    >
                      {item.url && item.mediaType === 'image' ? (
                        <img
                          src={item.url}
                          alt={item.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="text-center p-4">
                          <Icon className="h-9 w-9 text-[#C69C4D]/80 mx-auto mb-2" />
                          <span className="text-xs text-[#D8CEBE]/80 block">{item.eraLabel}</span>
                        </div>
                      )}
                      <div className="absolute top-2 right-2 rounded-md bg-[#12100E]/80 p-1.5 text-[#D9B66C] opacity-80 group-hover:opacity-100">
                        <Maximize2 className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-[#C69C4D]">
                        {CATEGORIES.find((c) => c.key === item.category)?.label} • {item.year || item.eraLabel}
                      </span>
                      <VerificationBadge status={item.verificationStatus} />
                    </div>

                    <h2 className="font-heritage text-lg font-bold text-[#F6F1E7]">{item.title}</h2>
                    <p className="mt-2 text-xs text-[#D8CEBE] leading-relaxed">{item.description}</p>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openLightbox(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D9B66C] hover:underline"
                      >
                        <Maximize2 className="h-3.5 w-3.5" /> Xem toàn màn hình
                      </button>
                      {item.externalLink && (
                        <a
                          href={item.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#D8CEBE] hover:text-[#D9B66C]"
                        >
                          Liên kết gốc <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <SourceCitations sourceIds={item.sourceIds} compact />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox toàn màn hình + Phóng to/Thu nhỏ */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#C69C4D]/25 bg-[#12100E]">
            <div>
              <h3 className="font-heritage text-base font-bold text-[#F6F1E7]">{lightboxItem.title}</h3>
              <p className="text-xs text-[#C69C4D]">
                {lightboxItem.eraLabel} {lightboxItem.year ? `• ${lightboxItem.year}` : ''}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
                className="rounded-md border border-[#C69C4D]/30 p-2 text-[#F6F1E7] hover:bg-[#2A1D14]"
                aria-label="Thu nhỏ"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="text-xs text-[#D9B66C] min-w-[48px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
                className="rounded-md border border-[#C69C4D]/30 p-2 text-[#F6F1E7] hover:bg-[#2A1D14]"
                aria-label="Phóng to"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="ml-2 rounded-md border border-[#C69C4D]/40 bg-[#2A1D14] p-2 text-[#D9B66C] hover:bg-[#3B281B]"
                aria-label="Đóng xem toàn màn hình"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto flex items-center justify-center p-6">
            {lightboxItem.url && lightboxItem.mediaType === 'image' ? (
              <img
                src={lightboxItem.url}
                alt={lightboxItem.title}
                style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                className="max-h-[78vh] max-w-full rounded-lg border border-[#C69C4D]/35 transition-transform duration-200"
              />
            ) : (
              <div
                style={{ transform: `scale(${zoom})` }}
                className="max-w-xl bg-parchment-card rounded-xl p-8 text-center transition-transform duration-200"
              >
                <FileText className="h-12 w-12 text-[#C69C4D] mx-auto mb-4" />
                <h4 className="font-heritage text-xl font-bold text-[#F6F1E7]">{lightboxItem.title}</h4>
                <p className="mt-3 text-sm text-[#D8CEBE] leading-relaxed">{lightboxItem.description}</p>
                {lightboxItem.externalLink && (
                  <a
                    href={lightboxItem.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#C69C4D] px-4 py-2 text-xs font-semibold text-[#12100E]"
                  >
                    Mở tư liệu gốc <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
