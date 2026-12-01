import React, { useState } from 'react';
import { ExternalLink, Newspaper } from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { PageHeader } from '../components/PageHeader';
import { VerificationBadge } from '../components/VerificationBadge';
import { ArticleOriginType } from '../types/heritage';

const ORIGIN_FILTERS: { key: ArticleOriginType | 'all'; label: string }[] = [
  { key: 'all', label: 'Tất cả bài viết' },
  { key: 'ho-tuong-written', label: 'Bài viết của Võ sư Hồ Tường' },
  { key: 'ho-tuong-interview', label: 'Bài phỏng vấn Võ sư Hồ Tường' },
  { key: 'other-author', label: 'Bài báo của các tác giả khác' },
];

export const PressPage: React.FC = () => {
  const { db } = useHeritage();
  const [filter, setFilter] = useState<ArticleOriginType | 'all'>('all');

  const articles = db.articles.filter((a) => filter === 'all' || a.originType === filter);

  return (
    <div>
      <PageHeader
        eyebrow="Module 7 • Thư mục báo chí & Tác quyền"
        title="Báo Chí và Tư Liệu"
        subtitle="Tập hợp các bài báo, bài nghiên cứu về Đại lão Võ sư Hồ Văn Lành và TS. Võ sư Hồ Tường. Mọi bài viết chỉ đăng tóm tắt do ban biên tập biên soạn, ghi rõ tác giả, cơ quan báo chí và liên kết về bài gốc."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          {ORIGIN_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                filter === f.key
                  ? 'bg-[#C69C4D] text-[#12100E]'
                  : 'border border-[#C69C4D]/30 bg-[#1B1714] text-[#D8CEBE] hover:border-[#C69C4D]/60'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((art) => (
            <article key={art.id} className="bg-parchment-card rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C69C4D]">
                    <Newspaper className="h-3.5 w-3.5" />
                    {art.newspaper} • {art.publishedDate}
                  </span>
                  <VerificationBadge status={art.verificationStatus} />
                </div>

                <span className="inline-block rounded border border-[#C69C4D]/35 bg-[#2A1D14] px-2.5 py-0.5 text-[11px] font-medium text-[#D9B66C] mb-2">
                  {art.originLabel}
                </span>

                <h2 className="font-heritage text-xl font-bold text-[#F6F1E7] leading-snug">
                  {art.title}
                </h2>
                <p className="mt-1.5 text-xs text-[#D8CEBE]/80">Tác giả / Nguồn: {art.author}</p>

                <p className="mt-3 text-sm text-[#D8CEBE] leading-relaxed">{art.editorialSummary}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#C69C4D]/15 flex items-center justify-between">
                <span className="text-[11px] text-[#D8CEBE]/65">Tóm tắt biên tập (không sao chép nguyên văn)</span>
                <a
                  href={art.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9B66C] hover:underline"
                >
                  Đọc bài gốc <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
