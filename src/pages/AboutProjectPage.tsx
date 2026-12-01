import React from 'react';
import { PageHeader } from '../components/PageHeader';

export const AboutProjectPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Thông tin dự án"
        title="Giới Thiệu Dự Án Bảo Tàng Số"
        subtitle="Công trình bảo tồn ký ức gia đình, lịch sử Võ đường Từ Thiện và di sản văn hóa phi vật thể quốc gia Võ Lâm Tân Khánh – Bà Trà."
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-sm sm:text-base text-[#D8CEBE] leading-relaxed">
        <div className="bg-parchment-card rounded-xl p-6 space-y-4">
          <h2 className="font-heritage text-xl font-bold text-[#F6F1E7]">1. Mục đích và ý nghĩa</h2>
          <p>
            Website <strong className="text-[#F6F1E7]">Di Sản Võ Học Từ Thiện – Hồ Văn Lành</strong> được xây
            dựng như một không gian bảo tàng số phi lợi nhuận nhằm lưu giữ, hệ thống hóa và lan tỏa những giá
            trị lịch sử, võ học và tinh thần nhân văn của cố Đại lão Võ sư Hồ Văn Lành (pháp danh võ thuật
            Từ Thiện, 1914–2005).
          </p>
          <p>
            Dự án không chỉ ghi lại hành trình cuộc đời của một bậc thầy nằm trong “Tứ tú” làng võ Sài Gòn
            trước năm 1975, mà còn tôn vinh truyền thống thượng võ, lòng từ bi và đạo làm người của môn phái
            Võ Lâm Tân Khánh – Bà Trà (TAKHADO).
          </p>
        </div>

        <div className="bg-parchment-card rounded-xl p-6 space-y-4">
          <h2 className="font-heritage text-xl font-bold text-[#F6F1E7]">2. Nguyên tắc biên tập &amp; Xác thực</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Không tự sáng tác sự kiện lịch sử, thành tích, lời nói hay giai thoại.</li>
            <li>Không sao chép nguyên văn các bài báo; mọi bài viết đều biên tập tóm tắt và dẫn liên kết gốc.</li>
            <li>
              Mọi thông tin chưa đủ chứng cứ gốc (như ngày tháng chi tiết, ảnh hiện vật chưa đối chiếu) đều
              được gắn nhãn <strong className="text-amber-300">“Chờ xác minh”</strong>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
