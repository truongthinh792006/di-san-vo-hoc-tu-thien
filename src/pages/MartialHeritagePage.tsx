import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { PageHeader } from '../components/PageHeader';
import { VerificationBadge } from '../components/VerificationBadge';
import { SourceCitations } from '../components/SourceCitations';
import { MartialItem } from '../types/heritage';

const TABS: { key: MartialItem['category'] | 'all'; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'truyen-thua', label: 'Nguồn gốc & Truyền thừa' },
  { key: 'quyen-thuat', label: 'Quyền thuật' },
  { key: 'binh-khi', label: 'Binh khí' },
  { key: 'bai-thieu', label: 'Bài thiệu' },
  { key: 'ky-thuat', label: 'Kỹ thuật đặc trưng' },
  { key: 'tu-lieu', label: 'Tư liệu huấn luyện' },
];

export const MartialHeritagePage: React.FC = () => {
  const { db } = useHeritage();
  const [tab, setTab] = useState<MartialItem['category'] | 'all'>('all');

  const items = db.martialHeritage.filter((m) => tab === 'all' || m.category === tab);

  return (
    <div>
      <PageHeader
        eyebrow="Module 4 • Võ Lâm Tân Khánh – Bà Trà (TAKHADO)"
        title="Di Sản Võ Học"
        subtitle="Tổng hợp hệ thống quyền thuật, binh khí, bài thiệu, kỹ thuật đặc trưng và nguồn gốc di sản văn hóa phi vật thể quốc gia Võ Lâm Tân Khánh – Bà Trà."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Nguyên tắc biên soạn */}
        <div className="mb-8 rounded-xl border border-[#C69C4D]/35 bg-[#2A1D14]/60 p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-[#D9B66C] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#D8CEBE] leading-relaxed">
            <strong className="text-[#F6F1E7]">Nguyên tắc bảo tồn học thuật:</strong> Mọi mô tả về bài quyền,
            binh khí, bài thiệu và kỹ pháp trong chuyên mục này đều bám sát tư liệu đã công bố của môn phái và
            TS. Võ sư Hồ Tường. Ban biên tập tuyệt đối không tự ý suy diễn hoặc sáng tác nội dung kỹ thuật khi
            chưa có văn bản gốc xác thực.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                tab === t.key
                  ? 'bg-[#C69C4D] text-[#12100E]'
                  : 'border border-[#C69C4D]/30 bg-[#1B1714] text-[#D8CEBE] hover:border-[#C69C4D]/60'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {items.map((item) => (
            <article key={item.id} className="bg-parchment-card rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider text-[#C69C4D]">
                  {TABS.find((t) => t.key === item.category)?.label}
                </span>
                <VerificationBadge status={item.verificationStatus} />
              </div>

              <h2 className="mt-2 font-heritage text-xl sm:text-2xl font-bold text-[#F6F1E7]">
                {item.name}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#D8CEBE] leading-relaxed">
                {item.description}
              </p>

              {item.excerpt && (
                <blockquote className="mt-4 rounded-lg border-l-2 border-[#C69C4D] bg-[#12100E]/70 p-4 font-heritage text-sm italic text-[#F6F1E7] leading-relaxed">
                  {item.excerpt}
                </blockquote>
              )}

              <p className="mt-3 text-xs text-[#D9B66C]/90">
                <strong>Ghi chú xuất xứ:</strong> {item.originNote}
              </p>

              <SourceCitations sourceIds={item.sourceIds} />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
