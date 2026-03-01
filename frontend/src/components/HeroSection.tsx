import { Badge } from '@/components/ui/badge';
import { Flame, Clock, Star, Zap } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="mb-6">
      {/* Featured Image */}
      <div className="w-full rounded-xl overflow-hidden shadow-card mb-5">
        <img
          src="/assets/generated/aiims-norcet-banner.dim_1200x400.png"
          alt="AIIMS NORCET 10th Nursing Officer Online Form 2026"
          className="w-full h-auto object-cover"
          width={1200}
          height={400}
          loading="eager"
        />
      </div>

      {/* Trigger Badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="inline-flex items-center gap-1 bg-urgent text-white text-xs font-bold px-3 py-1.5 rounded-full">
          <Flame className="w-3 h-3" /> Massive Vacancy
        </span>
        <span className="inline-flex items-center gap-1 bg-orange text-white text-xs font-bold px-3 py-1.5 rounded-full">
          <Star className="w-3 h-3" /> Golden Opportunity
        </span>
        <span className="inline-flex items-center gap-1 bg-navy-700 text-white text-xs font-bold px-3 py-1.5 rounded-full">
          <Clock className="w-3 h-3" /> Limited Time
        </span>
        <span className="inline-flex items-center gap-1 bg-teal text-white text-xs font-bold px-3 py-1.5 rounded-full">
          <Zap className="w-3 h-3" /> Apply Fast
        </span>
      </div>

      {/* H1 Heading */}
      <div
        className="rounded-xl p-5 md:p-7 mb-4"
        style={{
          background: 'linear-gradient(135deg, oklch(0.22 0.07 240) 0%, oklch(0.32 0.1 220) 60%, oklch(0.38 0.1 195) 100%)',
        }}
      >
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-black text-white leading-tight mb-3">
          AIIMS NORCET 10th Nursing Officer Online Form 2026 – 2551 Posts
        </h1>
        <p className="text-sm md:text-base text-navy-200 font-medium">
          <span className="text-urgent font-bold">Massive Vacancy</span>
          {' | '}
          <span className="text-orange font-bold">Golden Opportunity</span>
          {' | '}
          <span className="text-yellow-300 font-bold">Limited Time</span>
          {' | '}
          <span className="text-teal-light font-bold">Apply Fast</span>
        </p>
        <p className="text-navy-200 text-sm mt-2">
          AIIMS NORCET 10th 2026 Notification – All India Institute of Medical Sciences (AIIMS) ne{' '}
          <strong className="text-white">2551 Nursing Officer</strong> posts ke liye online applications
          invite ki hain. Yeh ek{' '}
          <strong className="text-orange">sone ki mauka (Golden Opportunity)</strong> hai sabhi nursing
          graduates ke liye. Last date se pehle apply karein!
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'कुल पद / Total Posts', value: '2551', color: 'bg-urgent text-white' },
          { label: 'शुरू तिथि / Start Date', value: '24 Feb 2026', color: 'bg-success text-white' },
          { label: 'अंतिम तिथि / Last Date', value: '16 Mar 2026', color: 'bg-orange text-white' },
          { label: 'आवेदन / Mode', value: 'Online', color: 'bg-navy-700 text-white' },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.color} rounded-lg p-3 text-center shadow-card`}>
            <div className="text-xl md:text-2xl font-heading font-black leading-tight">{stat.value}</div>
            <div className="text-xs font-medium opacity-90 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
