import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { PageHeader } from '../components/PageHeader';

export const SourcesCopyrightPage: React.FC = () => {
  const { db } = useHeritage();

  return (
    <div>
      <PageHeader
        eyebrow="Minh bạch tư liệu & Tác quyền"
        title="Nguồn Tư Liệu và Bản Quyền"
        subtitle="Danh mục đầy đủ các nguồn báo chí, cơ quan văn hóa và tài liệu lưu trữ được sử dụng làm căn cứ biên soạn nội dung trên bảo tàng số."
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="bg-parchment-card rounded-xl p-6 text-sm text-[#D8CEBE] leading-relaxed">
          <strong className="text-[#F6F1E7]">Cam kết bản quyền:</strong> Bản quyền các bài báo, phóng sự và
          tài liệu gốc thuộc về tác giả và cơ quan báo chí/đơn vị phát hành tương ứng. Bảo tàng số chỉ trích
          dẫn thông tin lịch sử đã kiểm chứng, biên soạn tóm tắt và cung cấp liên kết trực tiếp đến bài gốc.
        </div>

        <div className="space-y-4">
          {db.sources.map((src) => (
            <article key={src.id} className="bg-parchment-card rounded-xl p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#C69C4D]">
                {src.publisher} {src.publishedDate ? `• ${src.publishedDate}` : ''}
              </div>
              <h2 className="mt-1 font-heritage text-lg font-bold text-[#F6F1E7]">{src.title}</h2>
              {src.author && <p className="mt-1 text-xs text-[#D8CEBE]/80">Tác giả / Đơn vị: {src.author}</p>}
              {src.note && <p className="mt-2 text-sm text-[#D8CEBE]">{src.note}</p>}
              {src.url && (
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#D9B66C] hover:underline"
                >
                  Truy cập nguồn gốc <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
