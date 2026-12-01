import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { PageHeader } from '../components/PageHeader';
import { VerificationBadge } from '../components/VerificationBadge';
import { SourceCitations } from '../components/SourceCitations';
import { BiographyStageKey } from '../types/heritage';

const STAGES: { key: BiographyStageKey | 'all'; label: string }[] = [
  { key: 'all', label: 'Tất cả giai đoạn' },
  { key: 'que-huong-gia-dinh', label: 'Quê hương & Gia đình' },
  { key: 'tuoi-tho', label: 'Tuổi thơ' },
  { key: 'hoc-vo-bay-phien', label: 'Học võ thầy Bảy Phiên' },
  { key: 'ren-luyen-thuong-dai', label: 'Rèn luyện & Thượng đài' },
  { key: 'vo-duong-tu-thien', label: 'Võ đường Từ Thiện' },
  { key: 'hoat-dong-gioi-vo', label: 'Hoạt động giới võ' },
  { key: 'dao-tao-mon-sinh', label: 'Đào tạo môn sinh' },
  { key: 'truyen-ba-vo-thuat', label: 'Truyền bá võ thuật' },
  { key: 'nhung-nam-cuoi-doi', label: 'Những năm cuối đời' },
  { key: 'di-san-de-lai', label: 'Di sản để lại' },
];

export const BiographyPage: React.FC = () => {
  const { db } = useHeritage();
  const [selectedStage, setSelectedStage] = useState<BiographyStageKey | 'all'>('all');

  const events = db.timeline
    .filter((ev) => selectedStage === 'all' || ev.stage === selectedStage)
    .sort((a, b) => a.yearSort - b.yearSort);

  return (
    <div>
      <PageHeader
        eyebrow="Module 2 • Tiểu sử theo dòng thời gian"
        title="Cuộc Đời và Sự Nghiệp"
        subtitle="Biên niên sử cuộc đời Đại lão Võ sư Từ Thiện Hồ Văn Lành (1914–2005) từ quê hương Tân Phước Khánh đến Võ đường Từ Thiện và di sản để lại cho môn phái Võ Lâm Tân Khánh – Bà Trà."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Bộ lọc giai đoạn */}
        <div className="flex flex-wrap gap-2 mb-8">
          {STAGES.map((st) => (
            <button
              key={st.key}
              type="button"
              onClick={() => setSelectedStage(st.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selectedStage === st.key
                  ? 'bg-[#C69C4D] text-[#12100E]'
                  : 'border border-[#C69C4D]/30 bg-[#1B1714] text-[#D8CEBE] hover:border-[#C69C4D]/60'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        {events.length === 0 ? (
          <div className="bg-parchment-card rounded-xl p-8 text-center text-sm text-[#D8CEBE]">
            Giai đoạn này đang chờ bổ sung tư liệu xác thực từ gia đình và môn phái.
          </div>
        ) : (
          <div className="relative border-l-2 border-[#C69C4D]/35 pl-6 sm:pl-8 space-y-8">
            {events.map((ev) => (
              <article key={ev.id} className="relative bg-parchment-card rounded-xl p-6">
                <span className="absolute -left-[33px] sm:-left-[41px] top-7 h-4 w-4 rounded-full border-2 border-[#C69C4D] bg-[#12100E]" />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D9B66C]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{ev.dateLabel}</span>
                    <span className="text-[#C69C4D]/50">•</span>
                    <span className="text-[#C69C4D]">{ev.stageLabel}</span>
                  </div>
                  <VerificationBadge status={ev.verificationStatus} />
                </div>

                <h2 className="mt-3 font-heritage text-xl sm:text-2xl font-bold text-[#F6F1E7]">
                  {ev.title}
                </h2>
                <p className="mt-2 text-sm sm:text-base font-medium text-[#F6F1E7]/90 leading-relaxed">
                  {ev.summary}
                </p>
                <p className="mt-3 text-sm text-[#D8CEBE] leading-relaxed">{ev.details}</p>

                {ev.imageUrl && (
                  <figure className="mt-4">
                    <img
                      src={ev.imageUrl}
                      alt={ev.imageCaption || ev.title}
                      className="max-h-80 rounded-lg border border-[#C69C4D]/30 object-cover"
                    />
                    {ev.imageCaption && (
                      <figcaption className="mt-1.5 text-xs italic text-[#D8CEBE]/80">
                        {ev.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                <SourceCitations sourceIds={ev.sourceIds} />
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
