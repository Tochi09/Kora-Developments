import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DEVELOPMENTS, getWeightedProgress } from '../data/koraData';

export function ConstructionPage() {
  return (
    <div className="bg-[#FAF9F6] max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#D8DDD6]">
        <p className="text-xs font-medium text-[#B58938]">
          03 · Engineering &amp; Escrow Milestones
        </p>
        <h1 className="font-editorial text-4xl text-[#14241E] tracking-[-0.02em]">
          Construction Progress Monitor
        </h1>
        <p className="text-sm sm:text-base text-[#4A5A53] leading-relaxed">
          Consolidated monthly site certifications, drone progress logs, and
          quantity surveyor drawdown schedules are prepared for the next
          release. Current weighted completion across our four active sites is
          listed below.
        </p>
      </div>

      <div className="mt-8 divide-y divide-[#D8DDD6] border-b border-[#D8DDD6]">
        {DEVELOPMENTS.map((estate) => {
          const pct = getWeightedProgress(estate.milestones);
          return (
            <div
              key={estate.slug}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-4">
                <p className="font-editorial text-xl text-[#14241E]">
                  {estate.name}
                </p>
                <p className="text-xs text-[#4A5A53]">
                  {estate.district} · Handover {estate.handover}
                </p>
              </div>
              <div className="md:col-span-5 flex items-center gap-4">
                <div className="flex-1 h-[6px] bg-[#EEF0EC]">
                  <div
                    className="h-full bg-[#14241E]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-sm font-semibold tabular-nums text-[#14241E] w-12 text-right">
                  {pct}%
                </span>
              </div>
              <div className="md:col-span-3 md:text-right">
                <Link
                  to={`/developments/${estate.slug}#progress`}
                  className="text-xs font-medium text-[#14241E] hover:text-[#B58938] inline-flex items-center gap-1.5"
                >
                  <span>View site ledger</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
