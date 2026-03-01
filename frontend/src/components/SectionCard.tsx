import { ReactNode } from 'react';

interface SectionCardProps {
  id?: string;
  title: string;
  hindiTitle?: string;
  icon?: string;
  children: ReactNode;
}

export default function SectionCard({ id, title, hindiTitle, icon, children }: SectionCardProps) {
  return (
    <section id={id} className="section-card">
      <div className="section-header flex items-center gap-2">
        {icon && <span className="text-xl">{icon}</span>}
        <div>
          <h2 className="text-base md:text-lg font-heading font-bold leading-tight">{title}</h2>
          {hindiTitle && (
            <p className="text-xs text-white/80 font-normal leading-tight mt-0.5">{hindiTitle}</p>
          )}
        </div>
      </div>
      <div className="p-4 md:p-5">{children}</div>
    </section>
  );
}
