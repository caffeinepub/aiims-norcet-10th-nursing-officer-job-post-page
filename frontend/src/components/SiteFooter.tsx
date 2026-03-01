import { Heart } from 'lucide-react';
import { SiWhatsapp, SiTelegram } from 'react-icons/si';

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'jobsindia-norcet'
  );

  return (
    <footer className="mt-8" style={{ background: 'linear-gradient(135deg, oklch(0.18 0.06 240), oklch(0.22 0.07 240))' }}>
      {/* Social CTA Strip */}
      <div
        className="py-4 px-4"
        style={{ background: 'linear-gradient(90deg, oklch(0.48 0.22 27), oklch(0.55 0.22 27))' }}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <p className="text-white font-bold text-sm">
            🔔 Instant Job Alerts ke liye Join Karein:
          </p>
          <div className="flex gap-3">
            <a
              href="https://whatsapp.com/channel/0029VbBS8Wp5PO14qlHSRc3U"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-bold text-sm px-4 py-2 rounded-lg transition-colors"
            >
              <SiWhatsapp className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href="https://t.me/jobsindiaa_official"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-bold text-sm px-4 py-2 rounded-lg transition-colors"
            >
              <SiTelegram className="w-4 h-4" />
              Telegram
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <span className="text-navy-800 font-black text-xs">JI</span>
              </div>
              <span className="text-white font-heading font-bold text-lg">JobsIndia</span>
            </div>
            <p className="text-navy-200 text-xs leading-relaxed">
              India's trusted platform for Sarkari Naukri updates. We provide accurate, timely information
              about government job notifications, admit cards, and results.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm mb-3">Quick Links / त्वरित लिंक</h3>
            <ul className="space-y-1.5 text-xs text-navy-200">
              <li><a href="#latest-nursing-jobs" className="hover:text-white transition-colors">Latest Nursing Jobs</a></li>
              <li><a href="#aiims-recruitment" className="hover:text-white transition-colors">AIIMS Recruitment</a></li>
              <li><a href="#government-jobs" className="hover:text-white transition-colors">Government Jobs 2026</a></li>
              <li><a href="#admit-card" className="hover:text-white transition-colors">Admit Card Section</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-sm mb-3">Disclaimer / अस्वीकरण</h3>
            <p className="text-navy-200 text-xs leading-relaxed">
              This page is for informational purposes only. All information is sourced from official AIIMS
              notifications. Always verify details from the official website{' '}
              <a href="https://aiimsexams.ac.in" target="_blank" rel="noopener noreferrer" className="text-teal-light hover:underline">
                aiimsexams.ac.in
              </a>{' '}
              before applying.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-navy-300">
          <p>© {year} JobsIndia. All rights reserved. | AIIMS NORCET 10th Nursing Officer 2026</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-urgent fill-urgent" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-light hover:underline font-semibold"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
