import SectionCard from './SectionCard';
import CTAButtons from './CTAButtons';

const vacancies = [
  { institute: 'AIIMS New Delhi', category: 'UR/GEN', posts: 312 },
  { institute: 'AIIMS Bhopal', category: 'UR/GEN', posts: 198 },
  { institute: 'AIIMS Bhubaneswar', category: 'UR/GEN', posts: 187 },
  { institute: 'AIIMS Jodhpur', category: 'UR/GEN', posts: 215 },
  { institute: 'AIIMS Patna', category: 'UR/GEN', posts: 176 },
  { institute: 'AIIMS Raipur', category: 'UR/GEN', posts: 163 },
  { institute: 'AIIMS Rishikesh', category: 'UR/GEN', posts: 224 },
  { institute: 'AIIMS Nagpur', category: 'UR/GEN', posts: 145 },
  { institute: 'AIIMS Mangalagiri', category: 'UR/GEN', posts: 138 },
  { institute: 'AIIMS Gorakhpur', category: 'UR/GEN', posts: 127 },
  { institute: 'AIIMS Kalyani', category: 'UR/GEN', posts: 118 },
  { institute: 'Other AIIMS Institutions', category: 'UR/GEN', posts: 348 },
];

const total = vacancies.reduce((sum, v) => sum + v.posts, 0);

export default function VacancyDetails() {
  return (
    <SectionCard
      id="vacancy-details"
      title="Vacancy Details / रिक्ति विवरण"
      hindiTitle="पद-वार रिक्तियों की पूरी जानकारी"
      icon="📊"
    >
      <div className="bg-urgent/10 border border-urgent/30 rounded-lg p-3 mb-4 flex items-center gap-3">
        <span className="text-2xl font-heading font-black text-urgent">2551</span>
        <div>
          <div className="font-bold text-navy-800 text-sm">Total Nursing Officer Vacancies</div>
          <div className="text-xs text-muted-foreground">AIIMS NORCET 10th 2026 – Massive Vacancy Across India</div>
        </div>
      </div>

      <div className="table-scroll">
        <table className="w-full text-sm border-collapse min-w-[450px]">
          <thead>
            <tr style={{ background: 'linear-gradient(90deg, oklch(0.28 0.08 240), oklch(0.38 0.1 195))' }}>
              <th className="text-left text-white font-bold px-4 py-3">#</th>
              <th className="text-left text-white font-bold px-4 py-3">Post Name / पद नाम</th>
              <th className="text-left text-white font-bold px-4 py-3">Institute / संस्थान</th>
              <th className="text-right text-white font-bold px-4 py-3">Vacancies / रिक्तियां</th>
            </tr>
          </thead>
          <tbody>
            {vacancies.map((row, i) => (
              <tr
                key={row.institute}
                className={`${i % 2 === 0 ? 'bg-navy-50' : 'bg-white'} hover:bg-teal-light transition-colors`}
              >
                <td className="px-4 py-2.5 border-b border-border text-muted-foreground">{i + 1}</td>
                <td className="px-4 py-2.5 border-b border-border font-semibold text-navy-700">Nursing Officer</td>
                <td className="px-4 py-2.5 border-b border-border text-foreground">{row.institute}</td>
                <td className="px-4 py-2.5 border-b border-border text-right font-bold text-navy-800">{row.posts}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ background: 'linear-gradient(90deg, oklch(0.28 0.08 240), oklch(0.38 0.1 195))' }}>
              <td colSpan={3} className="px-4 py-3 text-white font-black text-base">
                कुल / Total Posts
              </td>
              <td className="px-4 py-3 text-right text-white font-black text-xl">{total}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="text-xs text-muted-foreground mt-2">
        * Vacancy distribution is indicative. Refer to official notification for exact category-wise (UR/OBC/SC/ST/EWS) breakup.
      </p>
      <CTAButtons showApply showTelegram />
    </SectionCard>
  );
}
