import SectionCard from './SectionCard';
import CTAButtons from './CTAButtons';

const steps = [
  {
    number: 1,
    title: 'Visit Official Website',
    hindiTitle: 'आधिकारिक वेबसाइट पर जाएं',
    description: 'Go to the official AIIMS recruitment portal at aiimsexams.ac.in. Look for the NORCET 10th 2026 notification link on the homepage under "Recruitment" section.',
    link: 'https://aiimsexams.ac.in',
    linkText: 'aiimsexams.ac.in →',
  },
  {
    number: 2,
    title: 'New Registration / नया पंजीकरण',
    hindiTitle: 'व्यक्तिगत विवरण भरें',
    description: "Click on 'New Registration' and fill in your personal details including Name, Date of Birth, Email ID, Mobile Number, and Category. Create your login credentials carefully.",
    link: null,
    linkText: null,
  },
  {
    number: 3,
    title: 'Upload Documents / दस्तावेज़ अपलोड करें',
    hindiTitle: 'फोटो, हस्ताक्षर और ID प्रमाण',
    description: 'Upload scanned copies of your recent Passport-size Photograph, Signature, and valid ID Proof (Aadhaar/PAN/Passport). Ensure files are in the specified format and size.',
    link: null,
    linkText: null,
  },
  {
    number: 4,
    title: 'Pay Application Fee / शुल्क भुगतान',
    hindiTitle: 'ऑनलाइन भुगतान करें',
    description: 'Pay the application fee online using Net Banking, Debit Card, Credit Card, or UPI. SC/ST/PwD candidates are exempted. Keep the payment receipt for future reference.',
    link: null,
    linkText: null,
  },
  {
    number: 5,
    title: 'Submit & Download Confirmation',
    hindiTitle: 'सबमिट करें और पुष्टि डाउनलोड करें',
    description: 'Review all details carefully before final submission. After successful submission, download and print the confirmation receipt/application form. Keep it safe for future reference.',
    link: null,
    linkText: null,
  },
];

export default function HowToApply() {
  return (
    <SectionCard
      id="how-to-apply"
      title="How To Apply / आवेदन कैसे करें"
      hindiTitle="AIIMS NORCET 10th 2026 Online Application Step-by-Step Guide"
      icon="📝"
    >
      <p className="text-sm text-muted-foreground mb-5">
        AIIMS NORCET 10th 2026 ke liye online apply karna bahut aasaan hai. Neeche diye gaye{' '}
        <strong>5 simple steps</strong> follow karein aur apna application successfully submit karein.
        Apply fast – limited time bachi hai!
      </p>

      <div className="space-y-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="flex gap-4 p-4 rounded-xl border border-border bg-white shadow-xs"
          >
            <div className="flex-shrink-0">
              <div className="step-number">{step.number}</div>
            </div>
            <div className="flex-1">
              <h3 className="font-heading font-bold text-navy-800 text-sm md:text-base mb-0.5">
                {step.title}
              </h3>
              <p className="text-xs text-teal font-semibold mb-1.5">{step.hindiTitle}</p>
              <p className="text-sm text-foreground leading-relaxed">{step.description}</p>
              {step.link && (
                <a
                  href={step.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1.5 text-xs font-bold text-teal hover:underline"
                >
                  🔗 {step.linkText}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <CTAButtons showApply showWhatsApp />
    </SectionCard>
  );
}
