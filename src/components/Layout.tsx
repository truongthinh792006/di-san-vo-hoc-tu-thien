import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Landmark,
  Shield,
  BookOpen,
  Award,
  Users,
  Image as ImageIcon,
  Newspaper,
  PenTool,
  Lock,
  Info,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ', icon: Landmark },
  { to: '/cuoc-doi', label: 'Cuộc đời & Sự nghiệp', icon: BookOpen },
  { to: '/vo-duong-tu-thien', label: 'Võ đường Từ Thiện', icon: Shield },
  { to: '/di-san-vo-hoc', label: 'Di sản Võ học', icon: Award },
  { to: '/the-he-mon-sinh', label: 'Thế hệ Môn sinh', icon: Users },
  { to: '/thu-vien-di-san', label: 'Thư viện Di sản', icon: ImageIcon },
  { to: '/bao-chi-tu-lieu', label: 'Báo chí & Tư liệu', icon: Newspaper },
  { to: '/luu-but-gop-tu-lieu', label: 'Lưu bút & Góp tư liệu', icon: PenTool },
];

export const Layout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-heritage-pattern text-[#F6F1E7]">
      {/* Thanh trên cùng tôn vinh di sản */}
      <div className="border-b border-[#C69C4D]/20 bg-[#0D0B0A]/90 px-4 py-1.5 text-center text-xs text-[#D8CEBE]">
        <span className="tracking-widest uppercase text-[#C69C4D]">
          Bảo tàng số tưởng niệm • Môn phái Võ Lâm Tân Khánh – Bà Trà (TAKHADO)
        </span>
      </div>

      {/* Header chính */}
      <header className="sticky top-0 z-40 border-b border-[#C69C4D]/25 bg-[#12100E]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C69C4D]/60 bg-[#2A1D14] text-[#D9B66C] font-heritage font-bold text-sm shadow-inner group-hover:border-[#D9B66C] transition-colors">
                TT
              </div>
              <div className="leading-tight">
                <div className="font-heritage text-sm sm:text-base font-bold tracking-wide text-[#F6F1E7]">
                  DI SẢN VÕ HỌC TỪ THIỆN
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#C69C4D]">
                  Đại Lão Võ Sư Hồ Văn Lành
                </div>
              </div>
            </Link>

            {/* Điều hướng desktop */}
            <nav className="hidden xl:flex items-center gap-1" aria-label="Điều hướng chính">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#3B281B] text-[#D9B66C] border border-[#C69C4D]/40'
                        : 'text-[#D8CEBE] hover:text-[#F6F1E7] hover:bg-[#2A1D14]/60'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                to="/quan-tri"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#C69C4D]/35 bg-[#2A1D14]/70 px-3 py-1.5 text-xs font-medium text-[#D9B66C] hover:bg-[#3B281B] transition-colors"
              >
                <Lock className="h-3.5 w-3.5" />
                Quản trị
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="xl:hidden inline-flex items-center justify-center rounded-md border border-[#C69C4D]/30 p-2 text-[#D9B66C] hover:bg-[#2A1D14]"
                aria-label="Mở menu điều hướng"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Menu Mobile / Tablet */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-[#C69C4D]/20 bg-[#171310] px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium ${
                      isActive
                        ? 'bg-[#3B281B] text-[#D9B66C] border border-[#C69C4D]/30'
                        : 'text-[#D8CEBE] hover:bg-[#2A1D14]'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 text-[#C69C4D]" />
                  {item.label}
                </NavLink>
              );
            })}
            <div className="pt-2 mt-2 border-t border-[#C69C4D]/15 grid grid-cols-2 gap-2">
              <Link
                to="/gioi-thieu-du-an"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-xs text-[#D8CEBE] bg-[#2A1D14]/60"
              >
                <Info className="h-3.5 w-3.5 text-[#C69C4D]" />
                Giới thiệu dự án
              </Link>
              <Link
                to="/quan-tri"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-xs text-[#D9B66C] bg-[#3B281B]"
              >
                <Lock className="h-3.5 w-3.5" />
                Khu vực Quản trị
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Nội dung trang */}
      <main key={location.pathname} className="flex-1 page-transition">
        <Outlet />
      </main>

      {/* Footer trang trọng */}
      <footer className="mt-16 border-t border-[#C69C4D]/25 bg-[#0D0B0A] text-[#D8CEBE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-heritage text-base font-bold text-[#D9B66C] tracking-wide">
                DI SẢN VÕ HỌC TỪ THIỆN – HỒ VĂN LÀNH
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D8CEBE]/90">
                Công trình bảo tàng số lưu giữ ký ức gia đình, lịch sử Võ đường Từ Thiện, di sản môn phái
                Võ Lâm Tân Khánh – Bà Trà (TAKHADO) và tinh thần võ đạo Việt Nam.
              </p>
              <p className="mt-3 font-heritage italic text-xs text-[#C69C4D]">
                “Một đời truyền võ – Một đời hướng thiện – Muôn đời lưu danh.”
              </p>
            </div>

            <div>
              <h4 className="font-heritage text-sm font-semibold text-[#F6F1E7] uppercase tracking-wider">
                Chuyên mục bảo tàng
              </h4>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-[#D9B66C] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heritage text-sm font-semibold text-[#F6F1E7] uppercase tracking-wider">
                Tài liệu & Quản trị
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <Link to="/gioi-thieu-du-an" className="hover:text-[#D9B66C] transition-colors">
                    Giới thiệu dự án bảo tồn di sản
                  </Link>
                </li>
                <li>
                  <Link to="/nguon-tu-lieu-ban-quyen" className="hover:text-[#D9B66C] transition-colors">
                    Nguồn tư liệu &amp; Chính sách bản quyền
                  </Link>
                </li>
                <li>
                  <Link to="/huong-dan-quan-tri" className="hover:text-[#D9B66C] transition-colors">
                    Hướng dẫn quản trị &amp; bổ sung nội dung
                  </Link>
                </li>
                <li>
                  <Link to="/quan-tri" className="text-[#D9B66C] hover:underline">
                    Đăng nhập Khu vực Quản trị
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="heritage-divider my-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8CEBE]/75">
            <p>
              © {new Date().getFullYear()} Bảo tàng số Di Sản Võ Học Từ Thiện – Hồ Văn Lành. Mọi tư liệu
              báo chí đều dẫn nguồn và liên kết bài gốc.
            </p>
            <p>Thông tin chưa đủ chứng cứ gốc được đánh dấu “Chờ xác minh”.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
