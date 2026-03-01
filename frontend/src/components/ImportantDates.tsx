import SectionCard from './SectionCard';
import CTAButtons from './CTAButtons';
import { AlertTriangle } from 'lucide-react';

const dates = [
  { event: 'Online Application Start Date / आवेदन शुरू', date: '24 February 2026', urgent: false },
  { event: 'Online Application Last Date / अंतिम तिथि ⚠️', date: '16 March 2026', urgent: true },
  { event: 'Fee Payment Last Date / शुल्क भुगतान अंतिम तिथि', date: '16 March 2026', urgent: true },
  { event: 'Admit Card Release / प्रवेश पत्र', date: 'To Be Announced (TBA)', urgent: false },
  { event: 'Exam Date / परीक्षा तिथि', date: 'To Be Announced (TBA)', urgent: false },
  { event: 'Result Declaration / परिणाम', date: 'To Be Announced (TBA)', urgent: false },
];

export default function ImportantDates() {
  return (
    <SectionCard
      id="important-dates"
      title="महत्वपूर्ण तिथियां / Important Dates"
      hindiTitle="सभी महत्वपूर्ण तारीखें यहाँ देखें"
      icon="📅"
    >
      <div className="bg-orange-light border border-orange rounded-lg p-3 mb-4 flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-orange-dark flex-shrink-0 mt-0.5" />
        <p className="text-sm text-orange-dark font-semibold">
          ⚠️ <strong>Alert:</strong> Last date to apply is <strong>16 March 2026</strong>. Apply fast – limited time remaining!
          देर मत करें, अभी आवेदन करें!
        </p>
      </div>
      <div className="table-scroll">
        <table className="w-full text-sm border-collapse min-w-[400px]">
          <thead>
            <tr style={{ background: 'linear-gradient(90deg, oklch(0.28 0.08 240), oklch(0.38 0.1 195))' }}>
              <th className="text-left text-white font-bold px-4 py-3">Event / कार्यक्रम</th>
              <th className="text-left text-white font-bold px-4 py-3 w-48">Date / तिथि</th>
            </tr>
          </thead>
          <tbody>
            {dates.map((row, i) => (
              <tr
                key={row.event}
                className={
                  row.urgent
                    ? 'bg-red-50 border-l-4 border-urgent'
                    : i % 2 === 0
                    ? 'bg-navy-50'
                    : 'bg-white'
                }
              >
                <td className={`px-4 py-3 border-b border-border font-medium ${row.urgent ? 'text-urgent font-bold' : 'text-foreground'}`}>
                  {row.event}
                </td>
                <td className={`px-4 py-3 border-b border-border font-bold ${row.urgent ? 'text-urgent' : 'text-navy-700'}`}>
                  {row.date}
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
