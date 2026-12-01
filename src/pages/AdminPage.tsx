import React, { useState } from 'react';
import {
  Check,
  Download,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { PageHeader } from '../components/PageHeader';
import {
  hasConfiguredAdminPassphrase,
  isAdminAuthenticated,
  logoutAdmin,
  setupAdminPassphrase,
  verifyAdminPassphrase,
} from '../services/storageAdapter';
import {
  ArticleOriginType,
  BiographyStageKey,
  Disciple,
  GalleryCategory,
  MediaItem,
  PressArticle,
  SourceReference,
  TimelineEvent,
  VerificationStatus,
} from '../types/heritage';

type AdminTab = 'moderation' | 'timeline' | 'articles' | 'gallery' | 'disciples' | 'sources' | 'backup';

export const AdminPage: React.FC = () => {
  const {
    db,
    moderateSubmission,
    upsertTimelineEvent,
    deleteTimelineEvent,
    upsertArticle,
    deleteArticle,
    upsertMedia,
    deleteMedia,
    upsertDisciple,
    deleteDisciple,
    upsertSource,
    deleteSource,
    exportBackup,
    importBackup,
    resetDatabase,
  } = useHeritage();

  const [authed, setAuthed] = useState<boolean>(() => isAdminAuthenticated());
  const [hasPassphrase, setHasPassphrase] = useState<boolean>(() => hasConfiguredAdminPassphrase());
  const [passInput, setPassInput] = useState('');
  const [passConfirm, setPassConfirm] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('moderation');
  const [statusMessage, setStatusMessage] = useState('');

  // Form states cho thêm mới nhanh
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventYear, setNewEventYear] = useState('1960');
  const [newEventStage, setNewEventStage] = useState<BiographyStageKey>('vo-duong-tu-thien');
  const [newEventSummary, setNewEventSummary] = useState('');
  const [newEventStatus, setNewEventStatus] = useState<VerificationStatus>('pending_verification');

  const [newArtTitle, setNewArtTitle] = useState('');
  const [newArtAuthor, setNewArtAuthor] = useState('');
  const [newArtPaper, setNewArtPaper] = useState('');
  const [newArtDate, setNewArtDate] = useState('');
  const [newArtUrl, setNewArtUrl] = useState('');
  const [newArtOrigin, setNewArtOrigin] = useState<ArticleOriginType>('other-author');
  const [newArtSummary, setNewArtSummary] = useState('');

  const [newMediaTitle, setNewMediaTitle] = useState('');
  const [newMediaCat, setNewMediaCat] = useState<GalleryCategory>('chan-dung');
  const [newMediaEra, setNewMediaEra] = useState<MediaItem['era']>('1954-1975');
  const [newMediaType, setNewMediaType] = useState<MediaItem['mediaType']>('image');
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newMediaDesc, setNewMediaDesc] = useState('');

  const [newDiscName, setNewDiscName] = useState('');
  const [newDiscGen, setNewDiscGen] = useState('7');
  const [newDiscPeriod, setNewDiscPeriod] = useState('');
  const [newDiscDojo, setNewDiscDojo] = useState('Võ đường Từ Thiện');
  const [newDiscMemory, setNewDiscMemory] = useState('');

  const [newSrcTitle, setNewSrcTitle] = useState('');
  const [newSrcPub, setNewSrcPub] = useState('');
  const [newSrcUrl, setNewSrcUrl] = useState('');

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 4000);
  };

  const handleSetupPassphrase = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passInput !== passConfirm) {
      setAuthError('Hai lần nhập cụm mật khẩu không khớp.');
      return;
    }
    try {
      await setupAdminPassphrase(passInput);
      setHasPassphrase(true);
      setAuthed(true);
      setPassInput('');
      setPassConfirm('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Không thể thiết lập khóa quản trị.');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const ok = await verifyAdminPassphrase(passInput);
    if (ok) {
      setAuthed(true);
      setPassInput('');
    } else {
      setAuthError('Cụm mật khẩu quản trị không đúng.');
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setAuthed(false);
  };

  const handleDownloadBackup = () => {
    const json = exportBackup();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `di-san-tu-thien-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Đã xuất tệp sao lưu JSON thành công.');
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importBackup(String(reader.result || ''));
        notify('Đã nhập dữ liệu sao lưu thành công.');
      } catch (err) {
        notify(err instanceof Error ? err.message : 'Tệp JSON không hợp lệ.');
      }
    };
    reader.readAsText(file);
  };

  if (!authed) {
    return (
      <div>
        <PageHeader
          eyebrow="Bảo mật nội bộ • Không lưu mật khẩu trong mã nguồn"
          title="Khu Vực Quản Trị Nội Dung"
          subtitle="Xác thực bằng Web Crypto SHA-256 cục bộ trên trình duyệt quản trị viên. Phiên bản 1.0 vận hành với dữ liệu JSON và hỗ trợ xuất/nhập bản sao lưu."
        />
        <div className="mx-auto max-w-md px-4 py-12">
          <div className="bg-parchment-card rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#D9B66C] mb-4">
              {hasPassphrase ? <Lock className="h-5 w-5" /> : <KeyRound className="h-5 w-5" />}
              <h2 className="font-heritage text-xl font-bold text-[#F6F1E7]">
                {hasPassphrase ? 'Đăng nhập Quản trị viên' : 'Khởi tạo Khóa Quản trị lần đầu'}
              </h2>
            </div>

            {!hasPassphrase && (
              <p className="text-xs text-[#D8CEBE] leading-relaxed mb-4">
                Để bảo mật tuyệt đối (không lưu mật khẩu cứng trong JavaScript), hãy tự tạo cụm mật khẩu
                quản trị cho trình duyệt này (tối thiểu 8 ký tự). Hệ thống chỉ lưu mã băm SHA-256.
              </p>
            )}

            {authError && (
              <div className="mb-4 rounded-lg border border-red-500/40 bg-red-950/40 p-3 text-xs text-red-200">
                {authError}
              </div>
            )}

            <form onSubmit={hasPassphrase ? handleLogin : handleSetupPassphrase} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#D9B66C] mb-1.5">
                  Cụm mật khẩu quản trị
                </label>
                <input
                  type="password"
                  required
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                  placeholder="Nhập ít nhất 8 ký tự..."
                  className="w-full rounded-lg border border-[#C69C4D]/35 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
                />
              </div>

              {!hasPassphrase && (
                <div>
                  <label className="block text-xs font-medium text-[#D9B66C] mb-1.5">
                    Xác nhận lại cụm mật khẩu
                  </label>
                  <input
                    type="password"
                    required
                    value={passConfirm}
                    onChange={(e) => setPassConfirm(e.target.value)}
                    placeholder="Nhập lại giống ở trên..."
                    className="w-full rounded-lg border border-[#C69C4D]/35 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-[#C69C4D] px-4 py-2.5 text-sm font-semibold text-[#12100E] hover:bg-[#D9B66C] transition-colors"
              >
                {hasPassphrase ? 'Mở khóa Quản trị' : 'Thiết lập & Đăng nhập'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const pendingSubmissions = db.submissions.filter((s) => s.status === 'pending');

  return (
    <div>
      <PageHeader
        eyebrow="Hệ thống Quản trị Nội dung Di sản"
        title="Bảng Điều Khiển Quản Trị"
        subtitle="Kiểm duyệt đóng góp cộng đồng, cập nhật dòng thời gian, bài viết báo chí, thư viện ảnh/video/PDF, danh sách môn sinh, nguồn tham khảo và sao lưu dữ liệu JSON."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['moderation', `Duyệt đóng góp (${pendingSubmissions.length})`],
                ['timeline', `Dòng thời gian (${db.timeline.length})`],
                ['articles', `Báo chí (${db.articles.length})`],
                ['gallery', `Thư viện (${db.gallery.length})`],
                ['disciples', `Môn sinh (${db.disciples.length})`],
                ['sources', `Nguồn (${db.sources.length})`],
                ['backup', 'Sao lưu & Khôi phục'],
              ] as [AdminTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  activeTab === key
                    ? 'bg-[#C69C4D] text-[#12100E]'
                    : 'border border-[#C69C4D]/30 bg-[#1B1714] text-[#D8CEBE] hover:border-[#C69C4D]/60'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#C69C4D]/35 px-3.5 py-2 text-xs font-medium text-[#D9B66C] hover:bg-[#2A1D14]"
          >
            <LogOut className="h-3.5 w-3.5" /> Khóa phiên
          </button>
        </div>

        {statusMessage && (
          <div className="mb-6 rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-4 py-3 text-xs sm:text-sm text-emerald-100">
            {statusMessage}
          </div>
        )}

        {/* TAB 1: DUYỆT ĐÓNG GÓP */}
        {activeTab === 'moderation' && (
          <div className="space-y-4">
            <h2 className="font-heritage text-xl font-bold text-[#F6F1E7]">
              Lời tưởng nhớ &amp; Tư liệu cộng đồng gửi
            </h2>
            {db.submissions.map((sub) => (
              <div key={sub.id} className="bg-parchment-card rounded-xl p-5 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="uppercase font-semibold text-[#C69C4D]">{sub.type}</span>
                    <span>•</span>
                    <span className="text-[#F6F1E7] font-medium">{sub.senderName}</span>
                    <span className="text-[#D8CEBE]/75">({sub.senderRelation})</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        sub.status === 'approved'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                          : sub.status === 'rejected'
                          ? 'bg-red-950 text-red-300 border border-red-500/30'
                          : 'bg-amber-950 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {sub.status === 'approved'
                        ? 'Đã duyệt'
                        : sub.status === 'rejected'
                        ? 'Từ chối'
                        : 'Chờ duyệt'}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heritage text-base font-bold text-[#F6F1E7]">{sub.title}</h3>
                  <p className="mt-1 text-sm text-[#D8CEBE]">{sub.content}</p>
                  {sub.attachmentUrl && (
                    <a
                      href={sub.attachmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs text-[#D9B66C] underline"
                    >
                      Xem liên kết đính kèm
                    </a>
                  )}
                </div>

                <div className="flex items-start gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      moderateSubmission(sub.id, 'approved');
                      notify('Đã phê duyệt hiển thị công khai.');
                    }}
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-700/80 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-600"
                  >
                    <Check className="h-3.5 w-3.5" /> Duyệt
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      moderateSubmission(sub.id, 'rejected');
                      notify('Đã chuyển sang trạng thái từ chối.');
                    }}
                    className="inline-flex items-center gap-1 rounded-md bg-red-800/80 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
                  >
                    <X className="h-3.5 w-3.5" /> Từ chối
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: DÒNG THỜI GIAN */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newEventTitle.trim()) return;
                const item: TimelineEvent = {
                  id: `tl-${Date.now()}`,
                  dateLabel: newEventDate || `Năm ${newEventYear}`,
                  yearSort: Number(newEventYear) || 1960,
                  stage: newEventStage,
                  stageLabel: newEventStage,
                  title: newEventTitle.trim(),
                  summary: newEventSummary.trim(),
                  details: newEventSummary.trim(),
                  sourceIds: [],
                  verificationStatus: newEventStatus,
                };
                upsertTimelineEvent(item);
                setNewEventTitle('');
                setNewEventDate('');
                setNewEventSummary('');
                notify('Đã thêm sự kiện vào dòng thời gian.');
              }}
              className="bg-parchment-card rounded-xl p-5 space-y-3"
            >
              <h2 className="font-heritage text-lg font-bold text-[#F6F1E7]">Thêm mốc thời gian mới</h2>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  placeholder="Tiêu đề sự kiện *"
                  className="sm:col-span-2 rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
                <input
                  type="text"
                  value={newEventDate}
                  onChange={(e) => setNewEventDate(e.target.value)}
                  placeholder="Nhãn ngày/năm (VD: Năm 1962)"
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
                <input
                  type="number"
                  value={newEventYear}
                  onChange={(e) => setNewEventYear(e.target.value)}
                  placeholder="Năm sắp xếp"
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={newEventStage}
                  onChange={(e) => setNewEventStage(e.target.value as BiographyStageKey)}
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                >
                  <option value="que-huong-gia-dinh">Quê hương &amp; Gia đình</option>
                  <option value="tuoi-tho">Tuổi thơ</option>
                  <option value="hoc-vo-bay-phien">Học võ thầy Bảy Phiên</option>
                  <option value="ren-luyen-thuong-dai">Rèn luyện &amp; Thượng đài</option>
                  <option value="vo-duong-tu-thien">Võ đường Từ Thiện</option>
                  <option value="hoat-dong-gioi-vo">Hoạt động giới võ</option>
                  <option value="dao-tao-mon-sinh">Đào tạo môn sinh</option>
                  <option value="truyen-ba-vo-thuat">Truyền bá võ thuật</option>
                  <option value="nhung-nam-cuoi-doi">Những năm cuối đời</option>
                  <option value="di-san-de-lai">Di sản để lại</option>
                </select>
                <select
                  value={newEventStatus}
                  onChange={(e) => setNewEventStatus(e.target.value as VerificationStatus)}
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                >
                  <option value="pending_verification">Chờ xác minh</option>
                  <option value="verified">Đã đối chiếu tư liệu</option>
                </select>
              </div>
              <textarea
                rows={2}
                required
                value={newEventSummary}
                onChange={(e) => setNewEventSummary(e.target.value)}
                placeholder="Tóm tắt nội dung sự kiện *"
                className="w-full rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C69C4D] px-4 py-2 text-xs font-semibold text-[#12100E]"
              >
                <Plus className="h-3.5 w-3.5" /> Thêm sự kiện
              </button>
            </form>

            <div className="space-y-3">
              {db.timeline.map((ev) => (
                <div key={ev.id} className="bg-parchment-card rounded-lg p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#C69C4D]">
                      {ev.dateLabel} ({ev.yearSort}) • {ev.verificationStatus}
                    </div>
                    <div className="font-heritage text-base font-bold text-[#F6F1E7]">{ev.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deleteTimelineEvent(ev.id);
                      notify('Đã xóa sự kiện khỏi dòng thời gian.');
                    }}
                    className="rounded p-2 text-red-400 hover:bg-red-950/50"
                    aria-label="Xóa sự kiện"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: BÁO CHÍ */}
        {activeTab === 'articles' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newArtTitle.trim() || !newArtUrl.trim()) return;
                const item: PressArticle = {
                  id: `art-${Date.now()}`,
                  title: newArtTitle.trim(),
                  author: newArtAuthor.trim() || 'Đang cập nhật',
                  publishedDate: newArtDate.trim() || 'Đang cập nhật',
                  newspaper: newArtPaper.trim() || 'Báo chí',
                  originType: newArtOrigin,
                  originLabel:
                    newArtOrigin === 'ho-tuong-written'
                      ? 'Bài viết của Hồ Tường'
                      : newArtOrigin === 'ho-tuong-interview'
                      ? 'Bài phỏng vấn Hồ Tường'
                      : 'Bài báo của tác giả khác',
                  editorialSummary: newArtSummary.trim(),
                  originalUrl: newArtUrl.trim(),
                  verificationStatus: 'verified',
                };
                upsertArticle(item);
                setNewArtTitle('');
                setNewArtAuthor('');
                setNewArtPaper('');
                setNewArtDate('');
                setNewArtUrl('');
                setNewArtSummary('');
                notify('Đã thêm bài viết báo chí.');
              }}
              className="bg-parchment-card rounded-xl p-5 space-y-3"
            >
              <h2 className="font-heritage text-lg font-bold text-[#F6F1E7]">Thêm bài viết báo chí</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={newArtTitle}
                  onChange={(e) => setNewArtTitle(e.target.value)}
                  placeholder="Tiêu đề bài báo *"
                  className="sm:col-span-2 rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
                <select
                  value={newArtOrigin}
                  onChange={(e) => setNewArtOrigin(e.target.value as ArticleOriginType)}
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                >
                  <option value="other-author">Bài báo của tác giả khác</option>
                  <option value="ho-tuong-interview">Bài phỏng vấn Hồ Tường</option>
                  <option value="ho-tuong-written">Bài viết của Hồ Tường</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={newArtAuthor}
                  onChange={(e) => setNewArtAuthor(e.target.value)}
                  placeholder="Tác giả"
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
                <input
                  type="text"
                  value={newArtPaper}
                  onChange={(e) => setNewArtPaper(e.target.value)}
                  placeholder="Tên cơ quan báo chí"
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
                <input
                  type="text"
                  value={newArtDate}
                  onChange={(e) => setNewArtDate(e.target.value)}
                  placeholder="Ngày xuất bản"
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
              </div>
              <input
                type="url"
                required
                value={newArtUrl}
                onChange={(e) => setNewArtUrl(e.target.value)}
                placeholder="Liên kết bài gốc (https://...) *"
                className="w-full rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
              />
              <textarea
                rows={2}
                required
                value={newArtSummary}
                onChange={(e) => setNewArtSummary(e.target.value)}
                placeholder="Tóm tắt do ban biên tập biên soạn (không sao chép nguyên văn) *"
                className="w-full rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C69C4D] px-4 py-2 text-xs font-semibold text-[#12100E]"
              >
                <Plus className="h-3.5 w-3.5" /> Thêm bài viết
              </button>
            </form>

            <div className="space-y-3">
              {db.articles.map((art) => (
                <div key={art.id} className="bg-parchment-card rounded-lg p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#C69C4D]">
                      {art.newspaper} • {art.originLabel}
                    </div>
                    <div className="font-heritage text-base font-bold text-[#F6F1E7]">{art.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deleteArticle(art.id);
                      notify('Đã xóa bài viết.');
                    }}
                    className="rounded p-2 text-red-400 hover:bg-red-950/50"
                    aria-label="Xóa bài viết"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: THƯ VIỆN */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newMediaTitle.trim()) return;
                const item: MediaItem = {
                  id: `gal-${Date.now()}`,
                  title: newMediaTitle.trim(),
                  category: newMediaCat,
                  era: newMediaEra,
                  eraLabel: newMediaEra,
                  description: newMediaDesc.trim(),
                  mediaType: newMediaType,
                  url: newMediaType === 'image' ? newMediaUrl.trim() || undefined : undefined,
                  externalLink: newMediaType !== 'image' ? newMediaUrl.trim() || undefined : undefined,
                  sourceIds: [],
                  verificationStatus: 'verified',
                };
                upsertMedia(item);
                setNewMediaTitle('');
                setNewMediaUrl('');
                setNewMediaDesc('');
                notify('Đã thêm hiện vật/tư liệu vào Thư viện Di sản.');
              }}
              className="bg-parchment-card rounded-xl p-5 space-y-3"
            >
              <h2 className="font-heritage text-lg font-bold text-[#F6F1E7]">
                Thêm Hình ảnh / Video / Tài liệu PDF
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  value={newMediaTitle}
                  onChange={(e) => setNewMediaTitle(e.target.value)}
                  placeholder="Tiêu đề tư liệu *"
                  className="sm:col-span-2 rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
                <select
                  value={newMediaCat}
                  onChange={(e) => setNewMediaCat(e.target.value as GalleryCategory)}
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                >
                  <option value="chan-dung">Ảnh chân dung</option>
                  <option value="gia-dinh">Ảnh gia đình</option>
                  <option value="vo-duong">Ảnh võ đường</option>
                  <option value="mon-sinh">Ảnh môn sinh</option>
                  <option value="bang-cap">Bằng cấp &amp; Chứng nhận</option>
                  <option value="sach-tai-lieu">Sách &amp; Tài liệu</option>
                  <option value="video">Video tư liệu</option>
                  <option value="bao-chi">Báo chí</option>
                  <option value="ky-vat">Kỷ vật</option>
                </select>
                <select
                  value={newMediaType}
                  onChange={(e) => setNewMediaType(e.target.value as MediaItem['mediaType'])}
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                >
                  <option value="image">Hình ảnh</option>
                  <option value="video">Video</option>
                  <option value="document">Tài liệu / PDF</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={newMediaEra}
                  onChange={(e) => setNewMediaEra(e.target.value as MediaItem['era'])}
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                >
                  <option value="truoc-1954">Trước 1954</option>
                  <option value="1954-1975">1954 – 1975</option>
                  <option value="1975-2005">1975 – 2005</option>
                  <option value="sau-2005">Sau 2005</option>
                </select>
                <input
                  type="url"
                  value={newMediaUrl}
                  onChange={(e) => setNewMediaUrl(e.target.value)}
                  placeholder="URL ảnh / video / PDF (https://... hoặc ./assets/...)"
                  className="sm:col-span-2 rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
              </div>
              <textarea
                rows={2}
                required
                value={newMediaDesc}
                onChange={(e) => setNewMediaDesc(e.target.value)}
                placeholder="Mô tả tư liệu *"
                className="w-full rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C69C4D] px-4 py-2 text-xs font-semibold text-[#12100E]"
              >
                <Plus className="h-3.5 w-3.5" /> Lưu vào thư viện
              </button>
            </form>

            <div className="space-y-3">
              {db.gallery.map((g) => (
                <div key={g.id} className="bg-parchment-card rounded-lg p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#C69C4D]">
                      {g.category} • {g.mediaType} • {g.eraLabel}
                    </div>
                    <div className="font-heritage text-base font-bold text-[#F6F1E7]">{g.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deleteMedia(g.id);
                      notify('Đã xóa mục khỏi thư viện.');
                    }}
                    className="rounded p-2 text-red-400 hover:bg-red-950/50"
                    aria-label="Xóa tư liệu"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: MÔN SINH */}
        {activeTab === 'disciples' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newDiscName.trim()) return;
                const gen = Number(newDiscGen) || 7;
                const item: Disciple = {
                  id: `disc-${Date.now()}`,
                  fullName: newDiscName.trim(),
                  generation: gen,
                  generationLabel: `Thế hệ thứ ${gen}`,
                  studyPeriod: newDiscPeriod.trim() || 'Chờ xác minh',
                  dojo: newDiscDojo.trim() || 'Võ đường Từ Thiện',
                  verifiedAchievements: [],
                  memoryOfMaster: newDiscMemory.trim() || 'Đang bổ sung hồi ức.',
                  sourceIds: [],
                  verificationStatus: 'pending_verification',
                };
                upsertDisciple(item);
                setNewDiscName('');
                setNewDiscPeriod('');
                setNewDiscMemory('');
                notify('Đã thêm hồ sơ môn sinh (mặc định trạng thái Chờ xác minh).');
              }}
              className="bg-parchment-card rounded-xl p-5 space-y-3"
            >
              <h2 className="font-heritage text-lg font-bold text-[#F6F1E7]">Thêm hồ sơ môn sinh</h2>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  required
                  value={newDiscName}
                  onChange={(e) => setNewDiscName(e.target.value)}
                  placeholder="Họ và tên *"
                  className="sm:col-span-2 rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
                <input
                  type="number"
                  value={newDiscGen}
                  onChange={(e) => setNewDiscGen(e.target.value)}
                  placeholder="Thế hệ (VD: 7, 8)"
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
                <input
                  type="text"
                  value={newDiscPeriod}
                  onChange={(e) => setNewDiscPeriod(e.target.value)}
                  placeholder="Thời gian theo học"
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
              </div>
              <input
                type="text"
                value={newDiscDojo}
                onChange={(e) => setNewDiscDojo(e.target.value)}
                placeholder="Võ đường"
                className="w-full rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
              />
              <textarea
                rows={2}
                value={newDiscMemory}
                onChange={(e) => setNewDiscMemory(e.target.value)}
                placeholder="Kỷ niệm về sư phụ"
                className="w-full rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C69C4D] px-4 py-2 text-xs font-semibold text-[#12100E]"
              >
                <Plus className="h-3.5 w-3.5" /> Thêm môn sinh
              </button>
            </form>

            <div className="space-y-3">
              {db.disciples.map((d) => (
                <div key={d.id} className="bg-parchment-card rounded-lg p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#C69C4D]">
                      Đời thứ {d.generation} • {d.dojo}
                    </div>
                    <div className="font-heritage text-base font-bold text-[#F6F1E7]">{d.fullName}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deleteDisciple(d.id);
                      notify('Đã xóa hồ sơ môn sinh.');
                    }}
                    className="rounded p-2 text-red-400 hover:bg-red-950/50"
                    aria-label="Xóa môn sinh"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: NGUỒN THAM KHẢO */}
        {activeTab === 'sources' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newSrcTitle.trim() || !newSrcPub.trim()) return;
                const item: SourceReference = {
                  id: `src-${Date.now()}`,
                  title: newSrcTitle.trim(),
                  publisher: newSrcPub.trim(),
                  url: newSrcUrl.trim() || undefined,
                };
                upsertSource(item);
                setNewSrcTitle('');
                setNewSrcPub('');
                setNewSrcUrl('');
                notify('Đã thêm nguồn tham khảo.');
              }}
              className="bg-parchment-card rounded-xl p-5 space-y-3"
            >
              <h2 className="font-heritage text-lg font-bold text-[#F6F1E7]">Thêm nguồn tham khảo</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={newSrcTitle}
                  onChange={(e) => setNewSrcTitle(e.target.value)}
                  placeholder="Tiêu đề tài liệu / bài báo *"
                  className="sm:col-span-2 rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
                <input
                  type="text"
                  required
                  value={newSrcPub}
                  onChange={(e) => setNewSrcPub(e.target.value)}
                  placeholder="Cơ quan / Nhà xuất bản *"
                  className="rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
                />
              </div>
              <input
                type="url"
                value={newSrcUrl}
                onChange={(e) => setNewSrcUrl(e.target.value)}
                placeholder="Liên kết gốc (nếu có)"
                className="w-full rounded border border-[#C69C4D]/30 bg-[#12100E] px-3 py-2 text-xs text-[#F6F1E7]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#C69C4D] px-4 py-2 text-xs font-semibold text-[#12100E]"
              >
                <Plus className="h-3.5 w-3.5" /> Thêm nguồn
              </button>
            </form>

            <div className="space-y-3">
              {db.sources.map((s) => (
                <div key={s.id} className="bg-parchment-card rounded-lg p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#C69C4D]">{s.publisher}</div>
                    <div className="font-heritage text-sm font-bold text-[#F6F1E7]">{s.title}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      deleteSource(s.id);
                      notify('Đã xóa nguồn tham khảo.');
                    }}
                    className="rounded p-2 text-red-400 hover:bg-red-950/50"
                    aria-label="Xóa nguồn"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: SAO LƯU & KHÔI PHỤC */}
        {activeTab === 'backup' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-parchment-card rounded-xl p-6">
              <Download className="h-6 w-6 text-[#C69C4D] mb-3" />
              <h3 className="font-heritage text-lg font-bold text-[#F6F1E7]">Xuất dữ liệu sao lưu</h3>
              <p className="mt-2 text-xs text-[#D8CEBE] leading-relaxed">
                Tải về toàn bộ cơ sở dữ liệu bảo tàng số dưới dạng tệp JSON để lưu trữ an toàn hoặc cập nhật
                vào mã nguồn GitHub (`src/data/initialHeritageData.json`).
              </p>
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#C69C4D] px-4 py-2 text-xs font-semibold text-[#12100E]"
              >
                <Download className="h-4 w-4" /> Tải tệp JSON
              </button>
            </div>

            <div className="bg-parchment-card rounded-xl p-6">
              <Upload className="h-6 w-6 text-[#C69C4D] mb-3" />
              <h3 className="font-heritage text-lg font-bold text-[#F6F1E7]">Nhập dữ liệu đã sao lưu</h3>
              <p className="mt-2 text-xs text-[#D8CEBE] leading-relaxed">
                Khôi phục toàn bộ nội dung từ tệp JSON sao lưu trước đó. Hệ thống sẽ kiểm tra cấu trúc hợp
                lệ trước khi áp dụng.
              </p>
              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#C69C4D]/45 bg-[#2A1D14] px-4 py-2 text-xs font-medium text-[#D9B66C] hover:bg-[#3B281B]">
                <Upload className="h-4 w-4" /> Chọn tệp JSON
                <input type="file" accept=".json,application/json" onChange={handleImportBackup} className="hidden" />
              </label>
            </div>

            <div className="bg-parchment-card rounded-xl p-6">
              <RotateCcw className="h-6 w-6 text-amber-400 mb-3" />
              <h3 className="font-heritage text-lg font-bold text-[#F6F1E7]">Khôi phục bản gốc</h3>
              <p className="mt-2 text-xs text-[#D8CEBE] leading-relaxed">
                Đưa dữ liệu trình duyệt về đúng trạng thái phát hành ban đầu trong mã nguồn tĩnh.
              </p>
              <button
                type="button"
                onClick={() => {
                  resetDatabase();
                  notify('Đã khôi phục dữ liệu về bản gốc.');
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-950/50 px-4 py-2 text-xs font-medium text-amber-200 hover:bg-amber-900/50"
              >
                <RotateCcw className="h-4 w-4" /> Khôi phục mặc định
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
