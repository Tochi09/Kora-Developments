import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CAPITAL_KPIS } from '../data/koraData';

export function TrackRecordPage() {
  return (
    <div className="bg-[#FAF9F6] max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#D8DDD6]">
        <p className="text-xs font-medium text-[#B58938]">
          06 · Completed Developments &amp; Audited Handovers
        </p>
        <h1 className="font-editorial text-4xl text-[#14241E] tracking-[-0.02em]">
          Institutional Track Record
        </h1>
        <p className="text-sm sm:text-base text-[#4A5A53] leading-relaxed">
          Detailed historical case studies, delivered gross development value
          schedules, and independent handover audits will be expanded in Pass 2.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#D8DDD6] divide-y lg:divide-y-0 divide-[#D8DDD6]">
        {CAPITAL_KPIS.map((kpi, idx) => (
          <div
            key={kpi.label}
            className={`py-6 px-4 ${idx > 0 ? 'lg:border-l lg:border-[#D8DDD6]' : ''}`}
          >
            <p className="font-editorial text-3xl text-[#14241E] tabular-nums">
              {kpi.value}
            </p>
            <p className="text-sm font-medium text-[#14241E] mt-1">{kpi.label}</p>
            <p className="text-xs text-[#4A5A53] mt-1">{kpi.context}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Link
          to="/developments"
          className="px-6 py-3 bg-[#14241E] text-[#FAF9F6] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#2B3F37]"
        >
          <span>View Current Pipeline</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
