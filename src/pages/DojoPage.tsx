import React, { useState } from 'react';
import { Shield, Heart, History, MessageSquareQuote } from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { PageHeader } from '../components/PageHeader';
import { VerificationBadge } from '../components/VerificationBadge';
import { SourceCitations } from '../components/SourceCitations';
import { DojoStory } from '../types/heritage';

const CATEGORIES: { key: DojoStory['category'] | 'all'; label: string }[] = [
  { key: 'all', label: 'Tất cả chuyên đề' },
  { key: 'lich-su', label: 'Lịch sử võ đường' },
  { key: 'y-nghia', label: 'Ý nghĩa tên gọi Từ Thiện' },
  { key: 'giao-duc', label: 'Giáo dục bằng võ thuật' },
  { key: 'hoi-uc', label: 'Hồi ức học trò' },
];

export const DojoPage: React.FC = () => {
  const { db } = useHeritage();
  const [filter, setFilter] = useState<DojoStory['category'] | 'all'>('all');

  const stories = db.dojoStories.filter((s) => filter === 'all' || s.category === filter);

  return (
    <div>
      <PageHeader
        eyebrow="Module 3 • Chuyên mục trọng tâm"
        title="Võ Đường Từ Thiện"
        subtitle="Không gian lưu giữ ký ức về lò võ Cầu Muối – nơi Đại lão Võ sư Hồ Văn Lành lấy võ danh 'Từ Thiện' để dạy võ, hành y cứu người, cảm hóa nhiều phận đời lầm lỡ và đào tạo hàng trăm võ sĩ danh tiếng."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Điểm nhấn tinh thần Võ đường Từ Thiện */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-parchment-card rounded-xl p-5">
            <Shield className="h-5 w-5 text-[#C69C4D] mb-2" />
            <h2 className="font-heritage text-base font-bold text-[#F6F1E7]">Lò võ Cầu Muối</h2>
            <p className="mt-1 text-xs text-[#D8CEBE] leading-relaxed">
              Thành lập từ thập niên 1950 tại Sài Gòn, trở thành một trong bốn võ đường tiêu biểu (“Tứ tú”).
            </p>
          </div>
          <div className="bg-parchment-card rounded-xl p-5">
            <Heart className="h-5 w-5 text-[#C69C4D] mb-2" />
            <h2 className="font-heritage text-base font-bold text-[#F6F1E7]">Đạo hiệu Từ Thiện</h2>
            <p className="mt-1 text-xs text-[#D8CEBE] leading-relaxed">
              Võ học gắn liền với Đông y cứu người nghèo và lòng bao dung thu phục người hoàn lương.
            </p>
          </div>
          <div className="bg-parchment-card rounded-xl p-5">
            <History className="h-5 w-5 text-[#C69C4D] mb-2" />
            <h2 className="font-heritage text-base font-bold text-[#F6F1E7]">Họ “Từ” &amp; Họ “Hồ”</h2>
            <p className="mt-1 text-xs text-[#D8CEBE] leading-relaxed">
              Quy ước đặt võ danh mang họ Từ cho nam võ sĩ và họ Hồ cho nữ võ sĩ thượng đài.
            </p>
          </div>
          <div className="bg-parchment-card rounded-xl p-5">
            <MessageSquareQuote className="h-5 w-5 text-[#C69C4D] mb-2" />
            <h2 className="font-heritage text-base font-bold text-[#F6F1E7]">Giữ lửa sau 1975</h2>
            <p className="mt-1 text-xs text-[#D8CEBE] leading-relaxed">
              Cha con võ sư Hồ Văn Lành – Hồ Tường bền bỉ gìn giữ sân tập qua nhiều thập kỷ biến động.
            </p>
          </div>
        </div>

        {/* Bộ lọc */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setFilter(c.key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                filter === c.key
                  ? 'bg-[#C69C4D] text-[#12100E]'
                  : 'border border-[#C69C4D]/30 bg-[#1B1714] text-[#D8CEBE] hover:border-[#C69C4D]/60'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {stories.map((story) => (
            <article key={story.id} className="bg-parchment-card rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C69C4D]">
                    {story.period}
                  </span>
                  <VerificationBadge status={story.verificationStatus} />
                </div>
                <h3 className="mt-2 font-heritage text-xl font-bold text-[#F6F1E7]">{story.title}</h3>
                <p className="mt-3 text-sm text-[#D8CEBE] leading-relaxed">{story.content}</p>
              </div>

              <div>
                <div className="mt-4 text-xs text-[#D9B66C]">
                  Người kể / Nguồn ghi: <span className="text-[#F6F1E7]">{story.authorOrNarrator}</span> (
                  {story.role})
                </div>
                <SourceCitations sourceIds={story.sourceIds} compact />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
