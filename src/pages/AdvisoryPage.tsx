import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function AdvisoryPage() {
  return (
    <div className="bg-[#FAF9F6] max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#D8DDD6]">
        <p className="text-xs font-medium text-[#B58938]">
          05 · Diaspora Desk &amp; Legal Structuring
        </p>
        <h1 className="font-editorial text-4xl text-[#14241E] tracking-[-0.02em]">
          Diaspora Investment Advisory
        </h1>
        <p className="text-sm sm:text-base text-[#4A5A53] leading-relaxed">
          Full remote closing guides, power-of-attorney templates, NGN/USD/GBP
          escrow remittance rails, and UK/US/EU buyer tax structuring notes will
          be published here in Pass 2.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Link
          to="/developments"
          className="px-6 py-3 bg-[#14241E] text-[#FAF9F6] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#2B3F37]"
        >
          <span>Explore Active Estates</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/inquire"
          className="px-6 py-3 border border-[#14241E] text-[#14241E] text-sm font-medium hover:bg-[#EEF0EC]"
        >
          Book Advisory Call
        </Link>
      </div>
    </div>
  );
}
