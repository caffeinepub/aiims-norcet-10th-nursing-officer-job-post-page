import SectionCard from './SectionCard';
import CTAButtons from './CTAButtons';
import { CreditCard } from 'lucide-react';

const fees = [
  { category: 'General / सामान्य', amount: '₹3,000', exempted: false },
  { category: 'OBC (Non-Creamy Layer)', amount: '₹3,000', exempted: false },
  { category: 'EWS (Economically Weaker Section)', amount: '₹3,000', exempted: false },
  { category: 'SC / ST', amount: '₹0 (Exempted)', exempted: true },
  { category: 'PwD (Persons with Disability)', amount: '₹0 (Exempted)', exempted: true },
];

export default function ApplicationFee() {
  return (
    <SectionCard
      id="application-fee"
      title="Application Fee / आवेदन शुल्क"
      hindiTitle="श्रेणी-वार आवेदन शुल्क की जानकारी"
      icon="💰"
    >
      <div className="table-scroll mb-4">
        <table className="w-full text-sm border-collapse min-w-[350px]">
          <thead>
            <tr style={{ background: 'linear-gradient(90deg, oklch(0.28 0.08 240), oklch(0.38 0.1 195))' }}>
              <th className="text-left text-white font-bold px-4 py-3">Category / श्रेणी</th>
              <th className="text-right text-white font-bold px-4 py-3">Fee / शुल्क</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((row, i) => (
              <tr
                key={row.category}
                className={
                  row.exempted
                    ? 'bg-success-light border-l-4 border-success'
                    : i % 2 === 0
                    ? 'bg-navy-50'
                    : 'bg-white'
                }
              >
                <td className={`px-4 py-3 border-b border-border font-medium ${row.exempted ? 'text-success-dark' : 'text-foreground'}`}>
                  {row.category}
                  {row.exempted && (
                    <span className="ml-2 text-xs bg-success text-white px-1.5 py-0.5 rounded font-bold">FREE</span>
                  )}
                </td>
                <td className={`px-4 py-3 border-b border-border text-right font-bold ${row.exempted ? 'text-success-dark' : 'text-urgent'}`}>
                  {row.amount}
                </td>
              </tr>
            ))}
            <tr className="bg-navy-50">
              <td className="px-4 py-3 border-b border-border font-semibold text-navy-700 flex items-center gap-2">
                <CreditCard className="w-4 h-4 inline" /> Payment Mode / भुगतान माध्यम
              </td>
              <td className="px-4 py-3 border-b border-border text-right text-navy-700 font-medium">
                Online (Net Banking / Debit Card / Credit Card / UPI)
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-orange-light border border-orange/40 rounded-lg p-3 text-sm text-orange-dark font-semibold">
        ⚠️ Fee Payment Last Date: <strong>16 March 2026</strong> – Pay before deadline to avoid rejection!
        अंतिम तिथि से पहले शुल्क जमा करें।
      </div>

      <CTAButtons showApply />
    </SectionCard>
  );
}
