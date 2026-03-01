import SectionCard from './SectionCard';
import CTAButtons from './CTAButtons';

const highlights = [
  { label: 'Organization / संगठन', value: 'All India Institute of Medical Sciences (AIIMS)', highlight: false },
  { label: 'Exam Name / परीक्षा नाम', value: 'NORCET 10th 2026', highlight: false },
  { label: 'Total Posts / कुल पद', value: '2551 Nursing Officer Posts', highlight: true },
  { label: 'Start Date / शुरू तिथि', value: '24 February 2026', highlight: false },
  { label: 'Last Date / अंतिम तिथि', value: '16 March 2026 ⚠️', highlight: true },
  { label: 'Application Mode / आवेदन मोड', value: 'Online', highlight: false },
  { label: 'Category / श्रेणी', value: 'Government Job (Sarkari Naukri)', highlight: false },
  { label: 'Location / स्थान', value: 'All India (Pan India)', highlight: false },
];

export default function QuickHighlights() {
  return (
    <SectionCard
      id="quick-overview"
      title="Quick Overview / Sarkari Job Highlights"
      hindiTitle="सरकारी नौकरी की मुख्य जानकारी"
      icon="📋"
    >
      <div className="table-scroll">
        <table className="w-full text-sm border-collapse min-w-[400px]">
          <thead>
            <tr style={{ background: 'linear-gradient(90deg, oklch(0.28 0.08 240), oklch(0.38 0.1 195))' }}>
              <th className="text-left text-white font-bold px-4 py-3 w-2/5">Field / विवरण</th>
              <th className="text-left text-white font-bold px-4 py-3">Details / जानकारी</th>
            </tr>
          </thead>
          <tbody>
            {highlights.map((row, i) => (
              <tr
                key={row.label}
                className={
                  row.highlight
                    ? 'bg-orange-light border-l-4 border-orange'
                    : i % 2 === 0
                    ? 'bg-navy-50'
                    : 'bg-white'
                }
              >
                <td className="px-4 py-3 font-semibold text-navy-700 border-b border-border">{row.label}</td>
                <td className={`px-4 py-3 border-b border-border ${row.highlight ? 'font-bold text-urgent' : 'text-foreground'}`}>
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CTAButtons showApply showWhatsApp />
    </SectionCard>
  );
}
