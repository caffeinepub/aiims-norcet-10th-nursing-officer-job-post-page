import { ArrowRight, Stethoscope, Building2, Briefcase, FileText } from 'lucide-react';

const relatedLinks = [
  {
    icon: <Stethoscope className="w-5 h-5" />,
    label: 'Latest Nursing Jobs',
    hindiLabel: 'नवीनतम नर्सिंग नौकरियां',
    href: '#latest-nursing-jobs',
    color: 'border-teal bg-teal-light text-teal-dark hover:bg-teal hover:text-white',
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    label: 'AIIMS Recruitment',
    hindiLabel: 'AIIMS भर्ती 2026',
    href: '#aiims-recruitment',
    color: 'border-navy-300 bg-navy-50 text-navy-700 hover:bg-navy-700 hover:text-white',
  },
  {
    icon: <Briefcase className="w-5 h-5" />,
    label: 'Government Jobs 2026',
    hindiLabel: 'सरकारी नौकरी 2026',
    href: '#government-jobs',
    color: 'border-orange bg-orange-light text-orange-dark hover:bg-orange hover:text-white',
  },
  {
    icon: <FileText className="w-5 h-5" />,
    label: 'Admit Card Section',
    hindiLabel: 'प्रवेश पत्र डाउनलोड',
    href: '#admit-card',
    color: 'border-success bg-success-light text-success-dark hover:bg-success hover:text-white',
  },
];

export default function RelatedJobs() {
  return (
    <section id="related-jobs" className="mb-6">
      <div className="bg-white rounded-xl shadow-card border border-border overflow-hidden">
        <div
          className="px-5 py-3"
          style={{
            background: 'linear-gradient(135deg, oklch(0.28 0.08 240), oklch(0.35 0.1 220))',
          }}
        >
          <h2 className="text-base md:text-lg font-heading font-bold text-white">
            🔗 Internal Links / Related Jobs
          </h2>
          <p className="text-xs text-white/80 mt-0.5">संबंधित नौकरियां और उपयोगी लिंक</p>
        </div>
        <div className="p-4 md:p-5">
          <p className="text-sm text-muted-foreground mb-4">
            AIIMS NORCET 10th 2026 ke alawa aur bhi government jobs available hain. Neeche diye gaye links
            se latest nursing jobs, AIIMS recruitment, aur admit card section explore karein:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 group ${link.color}`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex-shrink-0">{link.icon}</span>
                  <div>
                    <div className="font-bold text-sm">{link.label}</div>
                    <div className="text-xs opacity-75">{link.hindiLabel}</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
