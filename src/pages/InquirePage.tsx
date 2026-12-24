import { Link } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import { useBuyerDossier } from '../context/BuyerDossierContext';
import { useCurrency } from '../context/CurrencyContext';
import { findUnitById } from '../data/koraData';

export function InquirePage() {
  const { shortlistedUnitIds, heldUnitId, savedSimulation } = useBuyerDossier();
  const { formatPrice } = useCurrency();

  const savedUnits = shortlistedUnitIds
    .map((id) => findUnitById(id))
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const heldEntry = findUnitById(heldUnitId);

  return (
    <div className="bg-[#FAF9F6] max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
      <div className="max-w-2xl space-y-3 pb-10 border-b border-[#D8DDD6]">
        <p className="text-xs font-medium text-[#B58938]">
          07 · Private Advisory Desk
        </p>
        <h1 className="font-editorial text-4xl text-[#14241E] tracking-[-0.02em]">
          Inquire &amp; Reserve Allocation
        </h1>
        <p className="text-sm sm:text-base text-[#4A5A53] leading-relaxed">
          The complete interactive advisory intake, virtual viewing scheduler,
          and KYC briefing form lands in Pass 2. Your current shortlisted units
          and provisional hold are already attached to this dossier below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 border border-[#D8DDD6] bg-[#EEF0EC]/50 p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between border-b border-[#D8DDD6] pb-3">
            <h2 className="font-editorial text-2xl text-[#14241E]">
              Attached Buyer Dossier
            </h2>
            <span className="text-xs text-[#4A5A53] tabular-nums">
              {savedUnits.length} shortlisted
            </span>
          </div>

          {heldEntry && (
            <div className="p-4 bg-[#FAF9F6] border border-[#B58938] flex items-center gap-3 text-sm">
              <Lock className="w-4 h-4 text-[#B58938] shrink-0" />
              <span>
                Active 48-hour provisional hold:{' '}
                <strong className="font-semibold tabular-nums">
                  {heldEntry.unit.unitCode}
                </strong>{' '}
                at {heldEntry.estate.name}
              </span>
            </div>
          )}

          {savedUnits.length === 0 ? (
            <div className="py-6 space-y-3">
              <p className="text-sm text-[#4A5A53]">
                No residences have been shortlisted yet. Save units from any
                development dossier to include them in your inquiry.
              </p>
              <Link
                to="/developments"
                className="text-xs font-medium text-[#14241E] hover:text-[#B58938] inline-flex items-center gap-1.5 underline underline-offset-4"
              >
                <span>Browse developments</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#D8DDD6] border-t border-b border-[#D8DDD6]">
              {savedUnits.map(({ unit, estate }) => (
                <div
                  key={unit.id}
                  className="py-3.5 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#14241E] tabular-nums">
                      {unit.unitCode} · {estate.shortName}
                    </p>
                    <p className="text-xs text-[#4A5A53]">
                      {unit.typology} · {unit.areaSqm} sqm · {unit.floorLevel}
                    </p>
                  </div>
                  <span className="font-semibold text-[#14241E] tabular-nums">
                    {formatPrice(unit.priceNgn, { compact: true })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 border border-[#D8DDD6] bg-[#FAF9F6] p-6 sm:p-8 space-y-4">
          <h3 className="font-editorial text-xl text-[#14241E]">
            Direct Advisory Lines
          </h3>
          <div className="text-sm text-[#4A5A53] space-y-3 leading-relaxed">
            <p>
              <strong className="text-[#14241E] block">Lagos Head Office</strong>
              18A Gerrard Road, Old Ikoyi, Lagos · +234 (0) 201 884 9200
            </p>
            <p>
              <strong className="text-[#14241E] block">Abuja Desk</strong>
              Plot 44, Gana Street, Maitama, FCT · +234 (0) 209 623 1140
            </p>
            {savedSimulation && (
              <p className="pt-3 border-t border-[#D8DDD6] text-xs tabular-nums">
                Saved plan: {savedSimulation.unitTypology} ({savedSimulation.purchaseMode},{' '}
                {savedSimulation.depositPct}% deposit)
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
