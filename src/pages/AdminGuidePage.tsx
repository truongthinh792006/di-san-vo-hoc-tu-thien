import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

export const AdminGuidePage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Tài liệu vận hành"
        title="Hướng Dẫn Quản Trị & Bổ Sung Nội Dung"
        subtitle="Quy trình cập nhật tư liệu, kiểm duyệt lưu bút, sao lưu JSON và đồng bộ lên GitHub Pages."
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-sm text-[#D8CEBE] leading-relaxed">
        <div className="bg-parchment-card rounded-xl p-6 space-y-3">
          <h2 className="font-heritage text-xl font-bold text-[#F6F1E7]">1. Đăng nhập an toàn lần đầu</h2>
          <p>
            Truy cập <Link to="/quan-tri" className="text-[#D9B66C] underline">Khu vực Quản trị</Link>. Lần đầu
            tiên sử dụng trên trình duyệt, bạn sẽ tự đặt cụm mật khẩu quản trị (tối thiểu 8 ký tự). Hệ thống sử
            dụng Web Crypto API (SHA-256) để băm mật khẩu cục bộ, không lưu mật khẩu gốc trong mã nguồn.
          </p>
        </div>

        <div className="bg-parchment-card rounded-xl p-6 space-y-3">
          <h2 className="font-heritage text-xl font-bold text-[#F6F1E7]">2. Quy trình cập nhật &amp; xuất bản vĩnh viễn</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Chỉnh sửa, duyệt đóng góp, thêm ảnh/bài viết/môn sinh trong Bảng điều khiển Quản trị.</li>
            <li>Vào tab <strong>Sao lưu &amp; Khôi phục</strong> và nhấn <strong>Tải tệp JSON</strong>.</li>
            <li>
              Thay thế nội dung tệp <code>src/data/initialHeritageData.json</code> trong kho mã nguồn GitHub
              bằng tệp JSON vừa tải về, sau đó push lên nhánh chính để GitHub Actions tự động triển khai bản cập
              nhật cho toàn bộ người xem.
            </li>
          </ol>
        </div>

        <div className="bg-parchment-card rounded-xl p-6 space-y-3">
          <h2 className="font-heritage text-xl font-bold text-[#F6F1E7]">3. Quy chuẩn kiểm duyệt tư liệu</h2>
          <p>
            Chỉ chuyển trạng thái từ <em>Chờ xác minh</em> sang <em>Đã đối chiếu tư liệu</em> khi đã có ảnh
            chụp tài liệu gốc, bài báo chính thống hoặc xác nhận trực tiếp từ đại diện gia đình và Chưởng môn
            hiện tại.
          </p>
        </div>
      </div>
    </div>
  );
};
