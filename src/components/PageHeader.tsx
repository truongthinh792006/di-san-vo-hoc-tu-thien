import React from 'react';

interface Props {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const PageHeader: React.FC<Props> = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="border-b border-[#C69C4D]/25 bg-[#16120F]/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <span className="text-xs uppercase tracking-[0.22em] text-[#C69C4D]">{eyebrow}</span>
        <h1 className="mt-2 font-heritage text-3xl sm:text-4xl font-bold text-[#F6F1E7]">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base text-[#D8CEBE] leading-relaxed">{subtitle}</p>
      </div>
    </section>
  );
};
