import SectionCard from './SectionCard';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const faqData = [
  {
    question: 'What is AIIMS NORCET 10th 2026?',
    answer:
      'AIIMS NORCET (Nursing Officer Recruitment Common Eligibility Test) 10th 2026 is a centralized recruitment examination conducted by All India Institute of Medical Sciences (AIIMS), New Delhi for the recruitment of Nursing Officers across various AIIMS institutions in India. It is a golden opportunity for nursing graduates to secure a prestigious government job with excellent pay scale and job security.',
  },
  {
    question: 'How many vacancies are there in NORCET 10? (NORCET 10 mein kitni vacancies hain?)',
    answer:
      'AIIMS NORCET 10th 2026 has announced a massive vacancy of 2551 Nursing Officer posts across various AIIMS institutions all over India. This is one of the largest nursing recruitment drives in the government sector for 2026, making it a golden opportunity for all eligible nursing graduates seeking a stable government career.',
  },
  {
    question: 'What is the last date to apply for AIIMS NORCET 2026? (Aavedan ki antim tithi kya hai?)',
    answer:
      'The last date to apply online for AIIMS NORCET 10th 2026 is 16 March 2026. The online application started on 24 February 2026. Candidates must complete their registration and fee payment before the deadline. Apply fast as the limited time window closes soon. Do not miss this golden opportunity – aaj hi apply karein!',
  },
  {
    question: 'What is the age limit for NORCET 10th? (Aayu seema kya hai?)',
    answer:
      'The minimum age limit for AIIMS NORCET 10th 2026 is 18 years and the maximum age limit is 30 years as of the application closing date (16 March 2026). Age relaxation is applicable: SC/ST candidates get 5 years relaxation, OBC candidates get 3 years, PwD candidates get 10 years, and Ex-Servicemen get relaxation as per government rules.',
  },
  {
    question: 'What is the application fee for AIIMS NORCET? (Aavedan shulk kitna hai?)',
    answer:
      'The application fee for AIIMS NORCET 10th 2026 is Rs. 3000 for General, OBC, and EWS category candidates. SC, ST, and PwD category candidates are completely exempted from paying any application fee (Rs. 0). The fee can be paid online through Net Banking, Debit Card, Credit Card, or UPI payment methods before 16 March 2026.',
  },
  {
    question: 'What is the educational qualification required for AIIMS NORCET?',
    answer:
      'Candidates must have a B.Sc Nursing (4-year regular course) or equivalent qualification recognized by the Indian Nursing Council (INC). Alternatively, candidates with B.Sc (Post-Certificate) Nursing or equivalent are also eligible. The degree must be from a recognized university or institution approved by the Indian Nursing Council, and candidates must be registered as Nurse & Midwife with State Nursing Council.',
  },
  {
    question: 'What is the selection process for AIIMS NORCET? (Chayan prakriya kya hai?)',
    answer:
      'The selection process for AIIMS NORCET 10th 2026 consists of three stages: (1) Computer Based Test (CBT) – an objective MCQ-based written examination testing nursing knowledge and aptitude; (2) Document Verification – shortlisted candidates must verify their original documents; (3) Medical Examination – final selected candidates undergo a medical fitness test before appointment.',
  },
  {
    question: 'How to apply online for AIIMS NORCET 10th 2026? (Online apply kaise karein?)',
    answer:
      'To apply online for AIIMS NORCET 10th 2026: Step 1 – Visit the official AIIMS website at aiimsexams.ac.in; Step 2 – Click on New Registration and fill in your personal details; Step 3 – Upload required documents including Photo, Signature, and ID Proof; Step 4 – Pay the application fee online; Step 5 – Submit the form and download the confirmation receipt. Apply before 16 March 2026!',
  },
  {
    question: 'Which AIIMS institutions are included in NORCET 10th recruitment?',
    answer:
      'AIIMS NORCET 10th 2026 covers recruitment for Nursing Officer posts across multiple AIIMS institutions including AIIMS New Delhi, AIIMS Bhopal, AIIMS Bhubaneswar, AIIMS Jodhpur, AIIMS Patna, AIIMS Raipur, AIIMS Rishikesh, AIIMS Nagpur, AIIMS Mangalagiri, AIIMS Gorakhpur, AIIMS Kalyani, and other newly established AIIMS across India. Total 2551 posts are available.',
  },
  {
    question: 'When will the AIIMS NORCET 10th admit card be released? (Admit card kab aayega?)',
    answer:
      'The AIIMS NORCET 10th 2026 admit card release date has not been officially announced yet. Candidates are advised to regularly check the official AIIMS website at aiimsexams.ac.in for updates. Join our WhatsApp channel and Telegram channel to get instant notifications about admit card release and exam date announcements. Stay tuned for fast updates!',
  },
];

export default function FAQSection() {
  return (
    <SectionCard
      id="faq"
      title="Frequently Asked Questions (FAQs)"
      hindiTitle="अक्सर पूछे जाने वाले प्रश्न – AIIMS NORCET 10th 2026"
      icon="❓"
    >
      <p className="text-sm text-muted-foreground mb-4">
        AIIMS NORCET 10th 2026 ke baare mein sabse zyada pooche jaane wale sawaal aur unke jawab neeche diye gaye hain.
        Koi bhi doubt ho toh neeche comment karein ya hamare Telegram channel join karein.
      </p>

      <Accordion type="single" collapsible className="space-y-2">
        {faqData.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`faq-${index}`}
            className="border border-border rounded-lg overflow-hidden bg-white"
          >
            <AccordionTrigger className="px-4 py-3 text-left font-semibold text-navy-800 text-sm hover:text-teal hover:no-underline">
              <span className="flex items-start gap-2">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-navy-700 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  {index + 1}
                </span>
                <span>{faq.question}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4 pt-1">
              <div className="pl-8 text-sm text-foreground leading-relaxed border-l-2 border-teal ml-3">
                {faq.answer}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-5 flex flex-wrap gap-3">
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
    </SectionCard>
  );
}
