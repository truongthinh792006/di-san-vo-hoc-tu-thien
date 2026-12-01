export type VerificationStatus = 'verified' | 'pending_verification';

export interface SourceReference {
  id: string;
  title: string;
  author?: string;
  publisher: string;
  publishedDate?: string;
  url?: string;
  note?: string;
}

export type BiographyStageKey =
  | 'que-huong-gia-dinh'
  | 'tuoi-tho'
  | 'hoc-vo-bay-phien'
  | 'ren-luyen-thuong-dai'
  | 'truyen-ba-vo-thuat'
  | 'vo-duong-tu-thien'
  | 'hoat-dong-gioi-vo'
  | 'dao-tao-mon-sinh'
  | 'nhung-nam-cuoi-doi'
  | 'di-san-de-lai';

export interface TimelineEvent {
  id: string;
  dateLabel: string;
  yearSort: number;
  stage: BiographyStageKey;
  stageLabel: string;
  title: string;
  summary: string;
  details: string;
  imageUrl?: string;
  imageCaption?: string;
  sourceIds: string[];
  verificationStatus: VerificationStatus;
}

export interface DojoStory {
  id: string;
  title: string;
  category: 'lich-su' | 'y-nghia' | 'giao-duc' | 'hoi-uc';
  authorOrNarrator: string;
  role: string;
  period: string;
  content: string;
  sourceIds: string[];
  verificationStatus: VerificationStatus;
}

export interface MartialItem {
  id: string;
  category: 'quyen-thuat' | 'binh-khi' | 'bai-thieu' | 'ky-thuat' | 'truyen-thua' | 'tu-lieu';
  name: string;
  description: string;
  excerpt?: string;
  originNote: string;
  sourceIds: string[];
  verificationStatus: VerificationStatus;
}

export interface Disciple {
  id: string;
  fullName: string;
  martialName?: string;
  generation: number; // Ví dụ: 6 (Đại lão), 7 (Thế hệ con/truyền nhân trực tiếp), 8, 9...
  generationLabel: string;
  studyPeriod: string;
  dojo: string;
  verifiedAchievements: string[];
  memoryOfMaster: string;
  photoUrl?: string;
  sourceIds: string[];
  verificationStatus: VerificationStatus;
}

export type GalleryCategory =
  | 'chan-dung'
  | 'gia-dinh'
  | 'vo-duong'
  | 'mon-sinh'
  | 'bang-cap'
  | 'sach-tai-lieu'
  | 'video'
  | 'bao-chi'
  | 'ky-vat';

export interface MediaItem {
  id: string;
  title: string;
  category: GalleryCategory;
  era: 'truoc-1954' | '1954-1975' | '1975-2005' | 'sau-2005';
  eraLabel: string;
  year?: string;
  description: string;
  mediaType: 'image' | 'video' | 'document';
  url?: string;
  thumbnailUrl?: string;
  externalLink?: string;
  sourceIds: string[];
  verificationStatus: VerificationStatus;
}

export type ArticleOriginType = 'ho-tuong-written' | 'ho-tuong-interview' | 'other-author';

export interface PressArticle {
  id: string;
  title: string;
  author: string;
  publishedDate: string;
  newspaper: string;
  originType: ArticleOriginType;
  originLabel: string;
  coverImageUrl?: string;
  editorialSummary: string;
  originalUrl: string;
  verificationStatus: VerificationStatus;
}

export type ContributionType =
  | 'tribute'
  | 'memory'
  | 'photo'
  | 'video'
  | 'document'
  | 'disciple-info';

export interface CommunitySubmission {
  id: string;
  type: ContributionType;
  senderName: string;
  senderRelation: string;
  senderContact?: string;
  title: string;
  content: string;
  attachmentUrl?: string;
  discipleExtra?: {
    generation?: string;
    studyPeriod?: string;
    dojo?: string;
  };
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface HeritageDatabase {
  version: string;
  lastUpdated: string;
  sources: SourceReference[];
  timeline: TimelineEvent[];
  dojoStories: DojoStory[];
  martialHeritage: MartialItem[];
  disciples: Disciple[];
  gallery: MediaItem[];
  articles: PressArticle[];
  submissions: CommunitySubmission[];
}
