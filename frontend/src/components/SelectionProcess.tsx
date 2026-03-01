import SectionCard from './SectionCard';
import CTAButtons from './CTAButtons';
import { Monitor, FileCheck, Stethoscope } from 'lucide-react';

const steps = [
  {
    number: 1,
    icon: <Monitor className="w-6 h-6" />,
    title: 'Computer Based Test (CBT)',
    hindiTitle: 'कंप्यूटर आधारित परीक्षा',
    description:
      'An objective-type Multiple Choice Question (MCQ) paper conducted online. The exam tests candidates on Nursing subjects, General Knowledge, and Aptitude. Marks obtained in CBT form the basis for merit list preparation. Negative marking may apply as per official notification.',
  },
  {
    number: 2,
    icon: <FileCheck className="w-6 h-6" />,
    title: 'Document Verification',
    hindiTitle: 'दस्तावेज़ सत्यापन',
    description:
      'Candidates shortlisted based on CBT merit will be called for document verification. Original certificates including educational qualifications, age proof, category certificate, nursing registration, and identity proof must be presented. Failure to produce valid documents will result in disqualification.',
  },
  {
    number: 3,
    icon: <Stethoscope className="w-6 h-6" />,
    title: 'Medical Examination',
    hindiTitle: 'चिकित्सा परीक्षण',
    description:
      'Final selected candidates must undergo a medical fitness examination conducted by AIIMS medical board. Candidates must be physically and mentally fit as per the prescribed medical standards. Only medically fit candidates will receive the final appointment letter for Nursing Officer posts.',
  },
];

export default function SelectionProcess() {
  return (
    <SectionCard
      id="selection-process"
      title="Selection Process / चयन प्रक्रिया"
      hindiTitle="AIIMS NORCET 10th 2026 चयन के चरण"
      icon="🎯"
    >
      <p className="text-sm text-muted-foreground mb-5">
        AIIMS NORCET 10th 2026 ka selection process teen stages mein hoga. Sabhi stages mein qualify karna
        zaroori hai. Neeche poori selection process detail mein di gayi hai:
      </p>

      <div className="space-y-4">
        {steps.map((step) => (
          <div
            key={step.number}
            className="flex gap-4 p-4 rounded-xl border border-border bg-white shadow-xs hover:shadow-card transition-shadow"
          >
            <div className="flex-shrink-0">
              <div className="step-number">{step.number}</div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-teal">{step.icon}</span>
                <h3 className="font-heading font-bold text-navy-800 text-base">{step.title}</h3>
              </div>
              <p className="text-xs text-muted-foreground font-medium mb-2">{step.hindiTitle}</p>
              <p className="text-sm text-foreground leading-relaxed">{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      <CTAButtons showApply showTelegram />
    </SectionCard>
  );
}
