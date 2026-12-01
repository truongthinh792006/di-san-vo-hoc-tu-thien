import React, { useState } from 'react';
import { CheckCircle2, HeartHandshake, Send, ShieldAlert } from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';
import { PageHeader } from '../components/PageHeader';
import { ContributionType } from '../types/heritage';

const CONTRIBUTION_TYPES: { value: ContributionType; label: string }[] = [
  { value: 'tribute', label: 'Viết lời tưởng nhớ' },
  { value: 'memory', label: 'Kể lại kỷ niệm về Sư phụ / Võ đường' },
  { value: 'photo', label: 'Gửi liên kết ảnh tư liệu' },
  { value: 'video', label: 'Gửi liên kết video tư liệu' },
  { value: 'document', label: 'Gửi tài liệu lịch sử' },
  { value: 'disciple-info', label: 'Cung cấp thông tin môn sinh' },
];

export const ContributePage: React.FC = () => {
  const { db, addSubmission } = useHeritage();
  const [type, setType] = useState<ContributionType>('tribute');
  const [senderName, setSenderName] = useState('');
  const [senderRelation, setSenderRelation] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [generation, setGeneration] = useState('');
  const [studyPeriod, setStudyPeriod] = useState('');
  const [dojo, setDojo] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const approvedList = db.submissions.filter((s) => s.status === 'approved');
  const pendingCount = db.submissions.filter((s) => s.status === 'pending').length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !title.trim() || !content.trim()) return;

    addSubmission({
      type,
      senderName: senderName.trim(),
      senderRelation: senderRelation.trim() || 'Môn sinh / Người mến mộ',
      senderContact: senderContact.trim() || undefined,
      title: title.trim(),
      content: content.trim(),
      attachmentUrl: attachmentUrl.trim() || undefined,
      discipleExtra:
        type === 'disciple-info'
          ? {
              generation: generation.trim() || undefined,
              studyPeriod: studyPeriod.trim() || undefined,
              dojo: dojo.trim() || undefined,
            }
          : undefined,
    });

    setSenderName('');
    setSenderRelation('');
    setSenderContact('');
    setTitle('');
    setContent('');
    setAttachmentUrl('');
    setGeneration('');
    setStudyPeriod('');
    setDojo('');
    setSubmittedNotice(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Module 8 • Kết nối cộng đồng môn sinh & gia đình"
        title="Lưu Bút và Góp Tư Liệu"
        subtitle="Nơi thân nhân, môn sinh và các nhà nghiên cứu gửi lời tưởng nhớ, hồi ức, hình ảnh, video hoặc tài liệu lịch sử. Mọi nội dung gửi lên đều ở trạng thái chờ quản trị viên kiểm duyệt trước khi công khai."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form gửi đóng góp */}
          <div className="lg:col-span-7">
            <div className="bg-parchment-card rounded-xl p-6 sm:p-8">
              <h2 className="font-heritage text-2xl font-bold text-[#F6F1E7]">Gửi lưu bút hoặc tư liệu</h2>
              <p className="mt-1 text-xs text-[#D8CEBE]/80">
                Hiện có {pendingCount} đóng góp đang chờ Ban quản trị đối chiếu và phê duyệt.
              </p>

              {submittedNotice && (
                <div className="mt-5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 p-4 flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-emerald-100">
                    <strong>Đã tiếp nhận đóng góp của bạn!</strong> Nội dung đang ở trạng thái{' '}
                    <em>Chờ duyệt</em> và sẽ chỉ hiển thị công khai sau khi quản trị viên xác minh.
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#D9B66C] mb-1.5">
                    Loại đóng góp
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as ContributionType)}
                    className="w-full rounded-lg border border-[#C69C4D]/30 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
                  >
                    {CONTRIBUTION_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#D9B66C] mb-1.5">
                      Họ và tên người gửi *
                    </label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Ví dụ: Nguyễn Văn A"
                      className="w-full rounded-lg border border-[#C69C4D]/30 bg-[#12100E] px-3.5 py-2 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#D9B66C] mb-1.5">
                      Quan hệ với Sư phụ / Môn phái
                    </label>
                    <input
                      type="text"
                      value={senderRelation}
                      onChange={(e) => setSenderRelation(e.target.value)}
                      placeholder="Ví dụ: Môn sinh khóa 1970, Cháu nội..."
                      className="w-full rounded-lg border border-[#C69C4D]/30 bg-[#12100E] px-3.5 py-2 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#D9B66C] mb-1.5">
                    Email hoặc số điện thoại liên hệ (không công khai)
                  </label>
                  <input
                    type="text"
                    value={senderContact}
                    onChange={(e) => setSenderContact(e.target.value)}
                    placeholder="Để Ban quản trị liên hệ xác minh tư liệu khi cần"
                    className="w-full rounded-lg border border-[#C69C4D]/30 bg-[#12100E] px-3.5 py-2 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#D9B66C] mb-1.5">Tiêu đề *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Tóm tắt ngắn gọn nội dung lưu bút hoặc tư liệu"
                    className="w-full rounded-lg border border-[#C69C4D]/30 bg-[#12100E] px-3.5 py-2 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
                  />
                </div>

                {type === 'disciple-info' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-lg border border-[#C69C4D]/25 bg-[#12100E]/60 p-3">
                    <input
                      type="text"
                      value={generation}
                      onChange={(e) => setGeneration(e.target.value)}
                      placeholder="Thế hệ (VD: Đời thứ 8)"
                      className="rounded border border-[#C69C4D]/25 bg-[#12100E] px-3 py-1.5 text-xs text-[#F6F1E7]"
                    />
                    <input
                      type="text"
                      value={studyPeriod}
                      onChange={(e) => setStudyPeriod(e.target.value)}
                      placeholder="Thời gian theo học"
                      className="rounded border border-[#C69C4D]/25 bg-[#12100E] px-3 py-1.5 text-xs text-[#F6F1E7]"
                    />
                    <input
                      type="text"
                      value={dojo}
                      onChange={(e) => setDojo(e.target.value)}
                      placeholder="Võ đường theo học"
                      className="rounded border border-[#C69C4D]/25 bg-[#12100E] px-3 py-1.5 text-xs text-[#F6F1E7]"
                    />
                  </div>
                )}

                {(type === 'photo' || type === 'video' || type === 'document') && (
                  <div>
                    <label className="block text-xs font-medium text-[#D9B66C] mb-1.5">
                      Liên kết ảnh / video / tài liệu (Google Drive, YouTube, Imgur...)
                    </label>
                    <input
                      type="url"
                      value={attachmentUrl}
                      onChange={(e) => setAttachmentUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full rounded-lg border border-[#C69C4D]/30 bg-[#12100E] px-3.5 py-2 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-[#D9B66C] mb-1.5">
                    Nội dung chi tiết *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Viết lời tưởng nhớ, kỷ niệm hoặc mô tả nguồn gốc tư liệu..."
                    className="w-full rounded-lg border border-[#C69C4D]/30 bg-[#12100E] px-3.5 py-2.5 text-sm text-[#F6F1E7] focus:border-[#C69C4D] focus:outline-none"
                  />
                </div>

                <div className="flex items-start gap-2 text-xs text-[#D8CEBE]/80">
                  <ShieldAlert className="h-4 w-4 text-[#C69C4D] shrink-0 mt-0.5" />
                  <span>
                    Tất cả đóng góp phải chờ quản trị viên kiểm duyệt trước khi hiển thị công khai nhằm bảo
                    đảm tính trang trọng và chính xác lịch sử.
                  </span>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C69C4D] px-5 py-2.5 text-sm font-semibold text-[#12100E] hover:bg-[#D9B66C] transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Gửi chờ duyệt
                </button>
              </form>
            </div>
          </div>

          {/* Sổ lưu bút đã duyệt */}
          <div className="lg:col-span-5">
            <h2 className="font-heritage text-2xl font-bold text-[#F6F1E7] mb-4">
              Sổ lưu bút đã công khai ({approvedList.length})
            </h2>
            <div className="space-y-4">
              {approvedList.map((item) => (
                <article key={item.id} className="bg-parchment-card rounded-xl p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <HeartHandshake className="h-4 w-4 text-[#C69C4D]" />
                    <span className="text-[11px] text-[#D8CEBE]/70">
                      {new Date(item.submittedAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                  <h3 className="font-heritage text-base font-bold text-[#F6F1E7]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#D8CEBE] leading-relaxed italic">“{item.content}”</p>
                  <div className="mt-3 pt-2.5 border-t border-[#C69C4D]/15 text-xs text-[#D9B66C]">
                    — {item.senderName} ({item.senderRelation})
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
