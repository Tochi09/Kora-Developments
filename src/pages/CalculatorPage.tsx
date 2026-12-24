import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useBuyerDossier } from '../context/BuyerDossierContext';
import { useCurrency } from '../context/CurrencyContext';
import { getDevelopmentBySlug } from '../data/koraData';

export function CalculatorPage() {
  const { savedSimulation } = useBuyerDossier();
  const { formatPrice } = useCurrency();
  const estate = getDevelopmentBySlug(savedSimulation?.estateSlug);

  return (
    <div className="bg-[#FAF9F6] max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#D8DDD6]">
        <p className="text-xs font-medium text-[#B58938]">
          04 · Financial Structuring
        </p>
        <h1 className="font-editorial text-4xl text-[#14241E] tracking-[-0.02em]">
          Payment &amp; Yield Calculator
        </h1>
        <p className="text-sm sm:text-base text-[#4A5A53] leading-relaxed">
          The interactive multi-scenario amortization, FX sensitivity, and rental
          cashflow workspace lands in Pass 2. Your latest quick-launch simulation
          parameters are already preserved below.
        </p>
      </div>

      {savedSimulation && (
        <div className="mt-10 max-w-2xl border border-[#D8DDD6] bg-[#EEF0EC]/65 p-6 sm:p-8 space-y-5">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#D8DDD6] pb-4">
            <div>
              <p className="text-xs text-[#4A5A53]">Saved Dossier Simulation</p>
              <h2 className="font-editorial text-2xl text-[#14241E] mt-1">
                {estate ? estate.name : savedSimulation.estateSlug}
              </h2>
            </div>
            <span className="text-xs font-medium text-[#B58938]">
              {savedSimulation.purchaseMode}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-[#4A5A53] block">Typology</span>
              <span className="font-semibold text-[#14241E] mt-1 block">
                {savedSimulation.unitTypology}
              </span>
            </div>
            <div>
              <span className="text-[#4A5A53] block">Guide Price</span>
              <span className="font-semibold text-[#14241E] tabular-nums mt-1 block">
                {formatPrice(savedSimulation.unitPriceNgn, { compact: true })}
              </span>
            </div>
            <div>
              <span className="text-[#4A5A53] block">Deposit</span>
              <span className="font-semibold text-[#14241E] tabular-nums mt-1 block">
                {savedSimulation.depositPct}%
              </span>
            </div>
            <div>
              <span className="text-[#4A5A53] block">Tenor</span>
              <span className="font-semibold text-[#14241E] tabular-nums mt-1 block">
                {savedSimulation.tenorMonths === 0
                  ? 'Outright'
                  : `${savedSimulation.tenorMonths} months`}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#D8DDD6] flex flex-wrap gap-4">
            <Link
              to="/"
              className="px-5 py-2.5 border border-[#14241E] text-xs font-medium text-[#14241E] hover:bg-[#FAF9F6]"
            >
              Adjust on Overview
            </Link>
            <Link
              to="/inquire"
              className="px-5 py-2.5 bg-[#14241E] text-[#FAF9F6] text-xs font-medium inline-flex items-center gap-2 hover:bg-[#2B3F37]"
            >
              <span>Send to Advisory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
