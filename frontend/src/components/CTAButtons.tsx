interface CTAButtonsProps {
  showApply?: boolean;
  showWhatsApp?: boolean;
  showTelegram?: boolean;
  className?: string;
}

export default function CTAButtons({
  showApply = true,
  showWhatsApp = false,
  showTelegram = false,
  className = '',
}: CTAButtonsProps) {
  return (
    <div className={`flex flex-wrap gap-3 mt-5 ${className}`}>
      {showApply && (
        <a
          href="https://aiimsexams.ac.in"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-apply"
        >
          👉 आवेदन करें / Apply Online Now
        </a>
      )}
      {showWhatsApp && (
        <a
          href="https://whatsapp.com/channel/0029VbBS8Wp5PO14qlHSRc3U"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-whatsapp"
        >
          📲 Join WhatsApp for Fast Updates
        </a>
      )}
      {showTelegram && (
        <a
          href="https://t.me/jobsindiaa_official"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-telegram"
        >
          📢 Join Telegram Channel
        </a>
      )}
    </div>
  );
}
