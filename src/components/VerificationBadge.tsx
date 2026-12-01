import React from 'react';
import { ShieldCheck, Clock } from 'lucide-react';
import { VerificationStatus } from '../types/heritage';

interface Props {
  status: VerificationStatus;
  className?: string;
}

export const VerificationBadge: React.FC<Props> = ({ status, className = '' }) => {
  if (status === 'verified') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-[#C69C4D]/40 bg-[#C69C4D]/10 px-2.5 py-0.5 text-xs font-medium text-[#D9B66C] ${className}`}
        title="Thông tin đã được đối chiếu với nguồn tư liệu báo chí hoặc văn bản lưu trữ"
      >
        <ShieldCheck className="h-3.5 w-3.5" />
        Đã đối chiếu tư liệu
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-950/50 px-2.5 py-0.5 text-xs font-medium text-amber-300 ${className}`}
      title="Thông tin đang chờ gia đình, môn phái hoặc tư liệu gốc xác minh thêm"
    >
      <Clock className="h-3.5 w-3.5" />
      Chờ xác minh
    </span>
  );
};
