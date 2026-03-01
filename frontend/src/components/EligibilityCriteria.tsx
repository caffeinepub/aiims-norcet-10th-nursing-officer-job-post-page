import SectionCard from './SectionCard';
import CTAButtons from './CTAButtons';
import { GraduationCap, Calendar, Users, Briefcase } from 'lucide-react';

const ageRelaxation = [
  { category: 'SC / ST', relaxation: '5 Years' },
  { category: 'OBC (Non-Creamy Layer)', relaxation: '3 Years' },
  { category: 'PwD (General)', relaxation: '10 Years' },
  { category: 'PwD (SC/ST)', relaxation: '15 Years' },
  { category: 'Ex-Servicemen', relaxation: 'As per Govt. Rules' },
  { category: 'Widows / Divorced Women', relaxation: 'As per Govt. Rules' },
];

export default function EligibilityCriteria() {
  return (
    <SectionCard
      id="eligibility"
      title="Eligibility Criteria / पात्रता मानदंड"
      hindiTitle="शैक्षणिक योग्यता, आयु सीमा और छूट"
      icon="✅"
    >
      <p className="text-sm text-muted-foreground mb-4">
        AIIMS NORCET 10th 2026 ke liye apply karne se pehle neeche di gayi eligibility criteria dhyan se padhein.
        Sabhi eligible candidates is <strong>golden opportunity</strong> ka labh uthayein.
      </p>

      {/* Educational Qualification */}
      <div className="highlight-box border-teal bg-teal-light mb-4">
        <div className="flex items-center gap-2 mb-2">
          <GraduationCap className="w-5 h-5 text-teal-dark" />
          <h3 className="font-heading font-bold text-navy-800 text-base">
            Educational Qualification / शैक्षणिक योग्यता
          </h3>
        </div>
        <ul className="text-sm text-foreground space-y-1.5 list-none">
          <li className="flex items-start gap-2">
            <span className="text-teal-dark font-bold mt-0.5">✓</span>
            <span><strong>B.Sc Nursing</strong> (4-year regular course) from a recognized university/institution approved by Indian Nursing Council (INC)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-dark font-bold mt-0.5">✓</span>
            <span><strong>B.Sc (Post-Certificate) Nursing</strong> or equivalent qualification recognized by INC</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-teal-dark font-bold mt-0.5">✓</span>
            <span>Registered as <strong>Nurse & Midwife</strong> with State Nursing Council</span>
          </li>
        </ul>
      </div>

      {/* Age Limit */}
      <div className="highlight-box border-orange bg-orange-light mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-5 h-5 text-orange-dark" />
          <h3 className="font-heading font-bold text-navy-800 text-base">
            Age Limit / आयु सीमा
          </h3>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="bg-white rounded-lg px-4 py-2 border border-orange/30">
            <div className="text-xs text-muted-foreground">Minimum Age / न्यूनतम आयु</div>
            <div className="font-bold text-navy-800 text-lg">18 Years</div>
          </div>
          <div className="bg-white rounded-lg px-4 py-2 border border-orange/30">
            <div className="text-xs text-muted-foreground">Maximum Age / अधिकतम आयु</div>
            <div className="font-bold text-urgent text-lg">30 Years</div>
          </div>
          <div className="bg-white rounded-lg px-4 py-2 border border-orange/30">
            <div className="text-xs text-muted-foreground">As on / तिथि</div>
            <div className="font-bold text-navy-800 text-base">16 March 2026</div>
          </div>
        </div>
      </div>

      {/* Age Relaxation */}
      <div className="highlight-box border-navy-300 bg-navy-50 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-5 h-5 text-navy-700" />
          <h3 className="font-heading font-bold text-navy-800 text-base">
            Age Relaxation / आयु में छूट
          </h3>
        </div>
        <div className="table-scroll">
          <table className="w-full text-sm border-collapse min-w-[300px]">
            <thead>
              <tr className="bg-navy-700">
                <th className="text-left text-white font-bold px-3 py-2">Category / श्रेणी</th>
                <th className="text-left text-white font-bold px-3 py-2">Relaxation / छूट</th>
              </tr>
            </thead>
            <tbody>
              {ageRelaxation.map((row, i) => (
                <tr key={row.category} className={i % 2 === 0 ? 'bg-white' : 'bg-navy-50'}>
                  <td className="px-3 py-2 border-b border-border font-medium text-navy-700">{row.category}</td>
                  <td className="px-3 py-2 border-b border-border font-bold text-success-dark">{row.relaxation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Experience */}
      <div className="highlight-box border-success bg-success-light mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Briefcase className="w-5 h-5 text-success-dark" />
          <h3 className="font-heading font-bold text-navy-800 text-base">
            Experience / अनुभव
          </h3>
        </div>
        <p className="text-sm text-foreground">
          <strong>Fresher candidates may apply.</strong> No prior experience is mandatory for AIIMS NORCET 10th 2026.
          However, candidates with relevant nursing experience will be given preference during document verification.
          Naye graduates bhi is <strong>massive vacancy</strong> ke liye eligible hain!
        </p>
      </div>

      <CTAButtons showApply />
    </SectionCard>
  );
}
