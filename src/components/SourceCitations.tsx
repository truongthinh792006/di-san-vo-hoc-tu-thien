import React from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';
import { useHeritage } from '../context/HeritageContext';

interface Props {
  sourceIds: string[];
  compact?: boolean;
}

export const SourceCitations: React.FC<Props> = ({ sourceIds, compact = false }) => {
  const { getSourceById } = useHeritage();
  const sources = sourceIds
    .map((id) => getSourceById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  if (sources.length === 0) return null;

  return (
    <div className={compact ? 'mt-3 pt-2.5 border-t border-[#C69C4D]/15' : 'mt-4 pt-3 border-t border-[#C69C4D]/20'}>
      <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#C69C4D] mb-1.5">
        <BookOpen className="h-3.5 w-3.5" />
        <span>Nguồn tham khảo</span>
      </div>
      <ul className="space-y-1">
        {sources.map((src) => (
          <li key={src.id} className="text-xs text-[#D8CEBE] flex flex-wrap items-baseline gap-1.5">
            <span className="text-[#C69C4D]">•</span>
            <span className="font-medium text-[#F6F1E7]">{src.publisher}</span>
            {src.author && <span>({src.author})</span>}
            <span>– {src.title}</span>
            {src.url && (
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#D9B66C] hover:underline ml-1"
              >
                Bài gốc <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
