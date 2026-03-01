import SectionCard from './SectionCard';
import { ExternalLink, FileText, Globe } from 'lucide-react';

const links = [
  {
    label: 'Apply Online / ऑनलाइन आवेदन',
    href: 'https://aiimsexams.ac.in',
    badge: 'ACTIVE',
    badgeColor: 'bg-success text-white',
    icon: <ExternalLink className="w-4 h-4" />,
    description: 'Click here to apply online for AIIMS NORCET 10th 2026',
  },
  {
    label: 'Official Notification PDF / आधिकारिक अधिसूचना',
    href: 'https://aiimsexams.ac.in',
    badge: 'PDF',
    badgeColor: 'bg-urgent text-white',
    icon: <FileText className="w-4 h-4" />,
    description: 'Download official notification PDF for complete details',
  },
  {
    label: 'Official Website / आधिकारिक वेबसाइट',
    href: 'https://aiimsexams.ac.in',
    badge: 'OFFICIAL',
    badgeColor: 'bg-navy-700 text-white',
    icon: <Globe className="w-4 h-4" />,
    description: 'Visit AIIMS official recruitment portal',
  },
];

export default function ImportantLinks() {
  return (
    <SectionCard
      id="important-links"
      title="Important Links / महत्वपूर्ण लिंक"
      hindiTitle="Apply Online, Notification PDF और Official Website"
      icon="🔗"
    >
      <div className="space-y-3 mb-5">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-xl border-2 border-border bg-white hover:border-teal hover:shadow-card transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-teal group-hover:text-teal-dark transition-colors">{link.icon}</span>
              <div>
                <div className="font-bold text-navy-800 text-sm group-hover:text-teal-dark transition-colors">
                  {link.label}
                </div>
                <div className="text-xs text-muted-foreground">{link.description}</div>
              </div>
            </div>
            <span className={`flex-shrink-0 text-xs font-black px-2.5 py-1 rounded-full ${link.badgeColor}`}>
              {link.badge}
            </span>
          </a>
        ))}
      </div>

      {/* Social CTAs */}
      <div className="border-t border-border pt-4">
        <p className="text-sm font-semibold text-navy-700 mb-3">
          📣 Fast Updates ke liye Join Karein / Get Instant Job Alerts:
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://whatsapp.com/channel/0029VbBS8Wp5PO14qlHSRc3U"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-whatsapp"
          >
            📲 Join WhatsApp for Fast Updates
          </a>
          <a
            href="https://t.me/jobsindiaa_official"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-telegram"
          >
            📢 Join Telegram Channel
          </a>
        </div>
      </div>
    </SectionCard>
  );
}
