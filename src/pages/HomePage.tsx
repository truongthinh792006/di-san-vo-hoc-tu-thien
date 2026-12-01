import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  ExternalLink,
  HeartHandshake,
  Image as ImageIcon,
  Newspaper,
  Shield,
  Users,
} from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { VerificationBadge } from '../components/VerificationBadge';

export const HomePage: React.FC = () => {
  const { db } = useHeritage();

  const portraitItem = db.gallery.find((g) => g.category === 'chan-dung' && g.url);
  const featuredTimeline = db.timeline.slice(0, 5);
  const featuredGallery = db.gallery.slice(0, 3);
  const featuredArticles = db.articles.slice(0, 3);
  const approvedTributes = db.submissions.filter((s) => s.status === 'approved').slice(0, 3);

  return (
    <div>
      {/* HERO: Không gian tưởng niệm chính */}
      <section className="relative overflow-hidden border-b border-[#C69C4D]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Khung chân dung Đại lão Võ sư */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm">
                <div className="absolute -inset-2 rounded-2xl border border-[#C69C4D]/25 pointer-events-none" />
                <div className="bg-parchment-card rounded-xl p-4 shadow-2xl">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#C69C4D]/35 bg-[#12100E] flex flex-col items-center justify-center relative">
                    {portraitItem?.url ? (
                      <img
                        src={portraitItem.url}
                        alt="Chân dung Đại lão Võ sư Từ Thiện Hồ Văn Lành"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="p-6 text-center flex flex-col items-center justify-center h-full">
                        <div className="h-24 w-24 rounded-full border-2 border-[#C69C4D]/60 bg-[#2A1D14] flex items-center justify-center mb-5 shadow-inner">
                          <span className="font-heritage text-2xl font-bold text-[#D9B66C]">TT</span>
                        </div>
                        <p className="font-heritage text-lg font-semibold text-[#F6F1E7]">
                          Hồ Văn Lành – Từ Thiện
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-widest text-[#C69C4D]">
                          1914 – 2005 • Hưởng thọ 91 tuổi
                        </p>
                        <p className="mt-4 text-xs text-[#D8CEBE]/75 max-w-[230px] leading-relaxed">
                          Khung trưng bày chân dung lưu trữ. Quản trị viên có thể tải lên ảnh chân dung gốc
                          của gia đình tại Khu vực Quản trị.
                        </p>
                      </div>
                    )}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0D0B0A] via-[#0D0B0A]/80 to-transparent p-4 text-center">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#D9B66C]">
                        Chưởng môn Đời thứ VI • Võ Lâm Tân Khánh – Bà Trà
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Giới thiệu tưởng niệm */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C69C4D]/40 bg-[#2A1D14]/80 px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#D9B66C]">
                Không gian tưởng niệm &amp; Bảo tồn di sản
              </div>

              <h1 className="mt-5 font-heritage text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F6F1E7] leading-tight">
                Đại Lão Võ Sư <span className="text-[#D9B66C]">Hồ Văn Lành</span>
              </h1>
              <p className="mt-2 font-heritage text-lg sm:text-xl text-[#C69C4D]">
                Pháp danh võ thuật: <strong className="text-[#F6F1E7]">Từ Thiện</strong> • Môn phái{' '}
                <strong className="text-[#F6F1E7]">Võ Lâm Tân Khánh – Bà Trà (TAKHADO)</strong>
              </p>

              <blockquote className="mt-6 border-l-2 border-[#C69C4D] pl-4 py-1 text-left bg-[#2A1D14]/40 rounded-r-lg">
                <p className="font-heritage text-base sm:text-lg italic text-[#F6F1E7]">
                  “MỘT ĐỜI TRUYỀN VÕ – MỘT ĐỜI HƯỚNG THIỆN – MUÔN ĐỜI LƯU DANH.”
                </p>
              </blockquote>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#D8CEBE]">
                Sinh năm 1914 tại vùng đất võ Tân Phước Khánh (Bình Dương), cố Đại lão Võ sư Hồ Văn Lành là
                một trong “Tứ tú” của làng võ Sài Gòn trước năm 1975. Tại Võ đường Từ Thiện (khu vực Cầu
                Muối), ông không chỉ đào tạo nhiều thế hệ võ sĩ tài danh mà còn hành y cứu người, cảm hóa
                nhiều phận đời lầm lỡ hoàn lương và dày công sưu tầm, gìn giữ khoảng 200 bài quyền, binh khí
                cho di sản Võ Lâm Tân Khánh – Bà Trà.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  to="/cuoc-doi"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C69C4D] px-5 py-3 text-sm font-semibold text-[#12100E] hover:bg-[#D9B66C] transition-colors shadow-lg"
                >
                  Khám phá di sản
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/vo-duong-tu-thien"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C69C4D]/45 bg-[#2A1D14]/70 px-5 py-3 text-sm font-medium text-[#F6F1E7] hover:bg-[#3B281B] transition-colors"
                >
                  <Shield className="h-4 w-4 text-[#D9B66C]" />
                  Võ đường Từ Thiện
                </Link>
                <Link
                  to="/luu-but-gop-tu-lieu"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C69C4D]/25 px-4 py-3 text-sm font-medium text-[#D8CEBE] hover:text-[#F6F1E7] hover:border-[#C69C4D]/50 transition-colors"
                >
                  Gửi lời tưởng nhớ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHỈ SỐ DI SẢN */}
      <section className="border-b border-[#C69C4D]/15 bg-[#16120F]/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link to="/cuoc-doi" className="bg-parchment-card rounded-lg p-4 hover:border-[#C69C4D]/50 transition-colors">
              <div className="flex items-center gap-2 text-[#C69C4D] text-xs uppercase tracking-wider">
                <Calendar className="h-4 w-4" /> Dòng thời gian
              </div>
              <div className="mt-2 font-heritage text-2xl font-bold text-[#F6F1E7]">
                {db.timeline.length} dấu mốc
              </div>
              <p className="mt-1 text-xs text-[#D8CEBE]/80">Từ 1914 đến di sản hôm nay</p>
            </Link>

            <Link to="/di-san-vo-hoc" className="bg-parchment-card rounded-lg p-4 hover:border-[#C69C4D]/50 transition-colors">
              <div className="flex items-center gap-2 text-[#C69C4D] text-xs uppercase tracking-wider">
                <Award className="h-4 w-4" /> Hệ thống bài bản
              </div>
              <div className="mt-2 font-heritage text-2xl font-bold text-[#F6F1E7]">
                ~200 bài
              </div>
              <p className="mt-1 text-xs text-[#D8CEBE]/80">Quyền thuật &amp; binh khí lưu truyền</p>
            </Link>

            <Link to="/the-he-mon-sinh" className="bg-parchment-card rounded-lg p-4 hover:border-[#C69C4D]/50 transition-colors">
              <div className="flex items-center gap-2 text-[#C69C4D] text-xs uppercase tracking-wider">
                <Users className="h-4 w-4" /> Cây truyền thừa
              </div>
              <div className="mt-2 font-heritage text-2xl font-bold text-[#F6F1E7]">
                {db.disciples.length} hồ sơ
              </div>
              <p className="mt-1 text-xs text-[#D8CEBE]/80">Tiền bối &amp; các thế hệ môn sinh</p>
            </Link>

            <Link to="/bao-chi-tu-lieu" className="bg-parchment-card rounded-lg p-4 hover:border-[#C69C4D]/50 transition-colors">
              <div className="flex items-center gap-2 text-[#C69C4D] text-xs uppercase tracking-wider">
                <Newspaper className="h-4 w-4" /> Báo chí &amp; Nguồn
              </div>
              <div className="mt-2 font-heritage text-2xl font-bold text-[#F6F1E7]">
                {db.articles.length} bài viết
              </div>
              <p className="mt-1 text-xs text-[#D8CEBE]/80">Dẫn nguồn &amp; liên kết bài gốc</p>
            </Link>
          </div>
        </div>
      </section>

      {/* DÒNG THỜI GIAN LỊCH SỬ TÓM TẮT */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#C69C4D]">Biên niên sử</span>
            <h2 className="mt-1 font-heritage text-2xl sm:text-3xl font-bold text-[#F6F1E7]">
              Dòng thời gian lịch sử tiêu biểu
            </h2>
          </div>
          <Link
            to="/cuoc-doi"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D9B66C] hover:underline"
          >
            Xem toàn bộ tiểu sử <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative border-l border-[#C69C4D]/35 pl-6 space-y-6">
          {featuredTimeline.map((ev) => (
            <div key={ev.id} className="relative bg-parchment-card rounded-xl p-5">
              <span className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#C69C4D] bg-[#12100E]" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D9B66C]">
                  {ev.dateLabel} • {ev.stageLabel}
                </span>
                <VerificationBadge status={ev.verificationStatus} />
              </div>
              <h3 className="mt-2 font-heritage text-lg font-bold text-[#F6F1E7]">{ev.title}</h3>
              <p className="mt-1.5 text-sm text-[#D8CEBE] leading-relaxed">{ev.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HÌNH ẢNH & TƯ LIỆU NỔI BẬT */}
      <section className="border-y border-[#C69C4D]/15 bg-[#16120F]/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C69C4D]">Phòng trưng bày</span>
              <h2 className="mt-1 font-heritage text-2xl sm:text-3xl font-bold text-[#F6F1E7]">
                Tư liệu và hiện vật lưu trữ nổi bật
              </h2>
            </div>
            <Link
              to="/thu-vien-di-san"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D9B66C] hover:underline"
            >
              Mở Thư viện Di sản <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredGallery.map((item) => (
              <div key={item.id} className="bg-parchment-card rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/10] rounded-lg border border-[#C69C4D]/25 bg-[#12100E] flex items-center justify-center overflow-hidden mb-4">
                    {item.url ? (
                      <img src={item.url} alt={item.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="text-center p-4">
                        <ImageIcon className="h-8 w-8 text-[#C69C4D]/70 mx-auto mb-2" />
                        <span className="text-xs text-[#D8CEBE]/70">{item.eraLabel}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs text-[#C69C4D]">{item.year || item.eraLabel}</span>
                    <VerificationBadge status={item.verificationStatus} />
                  </div>
                  <h3 className="font-heritage text-base font-bold text-[#F6F1E7]">{item.title}</h3>
                  <p className="mt-2 text-xs text-[#D8CEBE] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BÀI VIẾT TUYỂN CHỌN & LỜI TƯỞNG NHỚ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Cột trái: Báo chí tuyển chọn */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C69C4D]">Báo chí &amp; Nghiên cứu</span>
                <h2 className="mt-1 font-heritage text-2xl font-bold text-[#F6F1E7]">
                  Những bài viết được tuyển chọn
                </h2>
              </div>
              <Link to="/bao-chi-tu-lieu" className="text-xs font-medium text-[#D9B66C] hover:underline">
                Xem tất cả
              </Link>
            </div>

            <div className="space-y-4">
              {featuredArticles.map((art) => (
                <article key={art.id} className="bg-parchment-card rounded-xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C69C4D]">
                    <span>
                      {art.newspaper} • {art.publishedDate}
                    </span>
                    <span className="rounded border border-[#C69C4D]/30 px-2 py-0.5 text-[11px] text-[#D9B66C]">
                      {art.originLabel}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heritage text-lg font-bold text-[#F6F1E7]">{art.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#D8CEBE] leading-relaxed">
                    {art.editorialSummary}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-[#D8CEBE]/75">Tác giả: {art.author}</span>
                    <a
                      href={art.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#D9B66C] hover:underline font-medium"
                    >
                      Đọc bài gốc <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Cột phải: Lời tưởng nhớ */}
          <div className="lg:col-span-5">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C69C4D]">Tri ân &amp; Hồi ức</span>
                <h2 className="mt-1 font-heritage text-2xl font-bold text-[#F6F1E7]">
                  Lời tưởng nhớ
                </h2>
              </div>
              <Link to="/luu-but-gop-tu-lieu" className="text-xs font-medium text-[#D9B66C] hover:underline">
                Viết lưu bút
              </Link>
            </div>

            <div className="space-y-4">
              {approvedTributes.map((trib) => (
                <div key={trib.id} className="bg-parchment-card rounded-xl p-5">
                  <HeartHandshake className="h-5 w-5 text-[#C69C4D] mb-2" />
                  <h3 className="font-heritage text-base font-semibold text-[#F6F1E7]">{trib.title}</h3>
                  <p className="mt-2 text-sm text-[#D8CEBE] italic leading-relaxed">“{trib.content}”</p>
                  <div className="mt-3 pt-2.5 border-t border-[#C69C4D]/15 text-xs text-[#D9B66C]">
                    — {trib.senderName} ({trib.senderRelation})
                  </div>
                </div>
              ))}

              <div className="rounded-xl border border-dashed border-[#C69C4D]/35 bg-[#1B1714]/60 p-5 text-center">
                <BookOpen className="h-6 w-6 text-[#C69C4D] mx-auto mb-2" />
                <p className="text-sm text-[#F6F1E7] font-medium">
                  Quý thân nhân, môn sinh có tư liệu hoặc kỷ niệm về Sư phụ?
                </p>
                <p className="mt-1 text-xs text-[#D8CEBE]/80">
                  Mọi đóng góp sẽ được Ban quản trị kiểm duyệt trước khi công khai trên bảo tàng số.
                </p>
                <Link
                  to="/luu-but-gop-tu-lieu"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#3B281B] border border-[#C69C4D]/40 px-4 py-2 text-xs font-medium text-[#D9B66C] hover:bg-[#5C3D28] transition-colors"
                >
                  Đóng góp tư liệu &amp; Lưu bút
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
