import React, { useMemo, useState } from 'react';
import { Search, Users, Award } from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { PageHeader } from '../components/PageHeader';
import { VerificationBadge } from '../components/VerificationBadge';
import { SourceCitations } from '../components/SourceCitations';

export const DisciplesPage: React.FC = () => {
  const { db } = useHeritage();
  const [query, setQuery] = useState('');
  const [generationFilter, setGenerationFilter] = useState<number | 'all'>('all');

  const generations = useMemo(() => {
    const unique = Array.from(new Set(db.disciples.map((d) => d.generation))).sort((a, b) => a - b);
    return unique;
  }, [db.disciples]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.disciples
      .filter((d) => generationFilter === 'all' || d.generation === generationFilter)
      .filter((d) => {
        if (!q) return true;
        return (
          d.fullName.toLowerCase().includes(q) ||
          (d.martialName && d.martialName.toLowerCase().includes(q)) ||
          d.dojo.toLowerCase().includes(q) ||
          d.memoryOfMaster.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.generation - b.generation);
  }, [db.disciples, generationFilter, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Module 5 • Cây truyền thừa & Môn đệ"
        title="Thế Hệ Môn Sinh"
        subtitle="Lưu giữ phả hệ truyền thừa từ bậc tiền bối đến Đại lão Võ sư Hồ Văn Lành và các thế hệ môn sinh Võ đường Từ Thiện – Võ Lâm Tân Khánh Bà Trà."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Thanh tìm kiếm & lọc */}
        <div className="bg-parchment-card rounded-xl p-4 mb-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[#C69C4D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo họ tên, võ danh, võ đường..."
              className="w-full rounded-lg border border-[#C69C4D]/30 bg-[#12100E] pl-9 pr-4 py-2 text-sm text-[#F6F1E7] placeholder:text-[#D8CEBE]/50 focus:border-[#C69C4D] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setGenerationFilter('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                generationFilter === 'all'
                  ? 'bg-[#C69C4D] text-[#12100E]'
                  : 'border border-[#C69C4D]/30 bg-[#12100E] text-[#D8CEBE]'
              }`}
            >
              Tất cả thế hệ
            </button>
            {generations.map((gen) => (
              <button
                key={gen}
                type="button"
                onClick={() => setGenerationFilter(gen)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  generationFilter === gen
                    ? 'bg-[#C69C4D] text-[#12100E]'
                    : 'border border-[#C69C4D]/30 bg-[#12100E] text-[#D8CEBE]'
                }`}
              >
                Đời thứ {gen}
              </button>
            ))}
          </div>
        </div>

        {/* Danh sách cây truyền thừa */}
        {filtered.length === 0 ? (
          <div className="bg-parchment-card rounded-xl p-8 text-center text-sm text-[#D8CEBE]">
            Không tìm thấy hồ sơ môn sinh phù hợp với từ khóa tìm kiếm.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((d) => (
              <article key={d.id} className="bg-parchment-card rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-14 rounded-full border border-[#C69C4D]/45 bg-[#12100E] overflow-hidden flex items-center justify-center shrink-0">
                        {d.photoUrl ? (
                          <img src={d.photoUrl} alt={d.fullName} className="h-full w-full object-cover" />
                        ) : (
                          <Users className="h-6 w-6 text-[#C69C4D]" />
                        )}
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#C69C4D]">
                          Đời thứ {d.generation} • {d.studyPeriod}
                        </span>
                        <h2 className="font-heritage text-xl font-bold text-[#F6F1E7]">{d.fullName}</h2>
                        <p className="text-xs text-[#D8CEBE]/80">{d.generationLabel}</p>
                      </div>
                    </div>
                    <VerificationBadge status={d.verificationStatus} />
                  </div>

                  <div className="mt-4 text-xs text-[#D9B66C]">
                    <strong>Võ đường:</strong> <span className="text-[#F6F1E7]">{d.dojo}</span>
                  </div>

                  {d.verifiedAchievements.length > 0 && (
                    <div className="mt-3">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C69C4D] mb-1">
                        <Award className="h-3.5 w-3.5" />
                        Thành tích / Vai trò được ghi nhận:
                      </div>
                      <ul className="space-y-1 text-xs text-[#D8CEBE]">
                        {d.verifiedAchievements.map((ach, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-[#C69C4D]">•</span>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <blockquote className="mt-4 rounded-lg border-l-2 border-[#C69C4D]/60 bg-[#12100E]/60 p-3 text-xs italic text-[#D8CEBE] leading-relaxed">
                    “{d.memoryOfMaster}”
                  </blockquote>
                </div>

                <SourceCitations sourceIds={d.sourceIds} compact />
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
