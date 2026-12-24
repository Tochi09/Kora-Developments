import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CAPITAL_KPIS,
  DEVELOPMENTS,
  EXECUTIVE_THESIS,
  HERO_MEDIA,
  getEstateAvailability,
  getWeightedProgress,
} from '../data/koraData';
import { useCurrency } from '../context/CurrencyContext';
import { PurchaseMode, useBuyerDossier } from '../context/BuyerDossierContext';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

const VIEWPORT = { once: true, amount: 0.05 as const };

const PURCHASE_MODES: PurchaseMode[] = [
  'Outright',
  'Milestone Plan',
  'Diaspora Mortgage',
];

const TENOR_OPTIONS: Record<PurchaseMode, number[]> = {
  Outright: [0],
  'Milestone Plan': [12, 18, 24, 36],
  'Diaspora Mortgage': [60, 120, 180],
};

export function OverviewPage() {
  const { formatPrice, formatPriceRange } = useCurrency();
  const { savedSimulation, saveSimulation } = useBuyerDossier();
  const navigate = useNavigate();

  // Interactive Quick-Launch Payment Snapshot state seeded from BuyerDossierContext
  const [selectedEstateSlug, setSelectedEstateSlug] = useState(
    savedSimulation?.estateSlug || DEVELOPMENTS[0].slug
  );

  const selectedEstate = useMemo(
    () =>
      DEVELOPMENTS.find((d) => d.slug === selectedEstateSlug) || DEVELOPMENTS[0],
    [selectedEstateSlug]
  );

  const typologyOptions = useMemo(() => {
    const map = new Map<string, number>();
    for (const u of selectedEstate.units) {
      const existing = map.get(u.typology);
      if (existing === undefined || u.priceNgn < existing) {
        map.set(u.typology, u.priceNgn);
      }
    }
    return Array.from(map.entries()).map(([typology, minPriceNgn]) => ({
      typology,
      minPriceNgn,
    }));
  }, [selectedEstate]);

  const [selectedTypology, setSelectedTypology] = useState<string>(() => {
    const initialEstate =
      DEVELOPMENTS.find((d) => d.slug === (savedSimulation?.estateSlug || '')) ||
      DEVELOPMENTS[0];
    const match = initialEstate.units.find(
      (u) => u.typology === savedSimulation?.unitTypology
    );
    return match ? match.typology : initialEstate.units[0].typology;
  });

  const [purchaseMode, setPurchaseMode] = useState<PurchaseMode>(
    savedSimulation?.purchaseMode || 'Milestone Plan'
  );
  const [depositPct, setDepositPct] = useState<number>(
    savedSimulation?.depositPct ?? 30
  );
  const [tenorMonths, setTenorMonths] = useState<number>(
    savedSimulation?.tenorMonths ?? 24
  );

  // Resolve current active typology price safely when estate changes
  const activeTypologyObj =
    typologyOptions.find((t) => t.typology === selectedTypology) ||
    typologyOptions[0];

  const handleEstateChange = (slug: string) => {
    setSelectedEstateSlug(slug);
    const nextEstate = DEVELOPMENTS.find((d) => d.slug === slug);
    if (nextEstate && nextEstate.units.length > 0) {
      setSelectedTypology(nextEstate.units[0].typology);
    }
  };

  const handleModeChange = (mode: PurchaseMode) => {
    setPurchaseMode(mode);
    if (mode === 'Outright') {
      setDepositPct(100);
      setTenorMonths(0);
    } else if (mode === 'Milestone Plan') {
      setDepositPct((prev) => (prev < 20 || prev > 70 ? 30 : prev));
      setTenorMonths(24);
    } else {
      setDepositPct((prev) => (prev < 20 || prev > 60 ? 25 : prev));
      setTenorMonths(120);
    }
  };

  const basePriceNgn = activeTypologyObj.minPriceNgn;
  const outrightDiscountedNgn = Math.round(basePriceNgn * 0.94);
  const effectivePriceNgn =
    purchaseMode === 'Outright' ? outrightDiscountedNgn : basePriceNgn;
  const effectiveDepositPct = purchaseMode === 'Outright' ? 100 : depositPct;
  const initialDepositNgn = Math.round(
    effectivePriceNgn * (effectiveDepositPct / 100)
  );
  const balanceNgn = Math.max(0, effectivePriceNgn - initialDepositNgn);

  // Simple indicative payment calculation
  const monthlyObligationNgn = useMemo(() => {
    if (purchaseMode === 'Outright' || tenorMonths <= 0) return 0;
    if (purchaseMode === 'Milestone Plan') {
      return Math.round(balanceNgn / tenorMonths);
    }
    // Diaspora mortgage indicative 9.5% annual USD-linked equivalent amortization
    const r = 0.095 / 12;
    const factor = Math.pow(1 + r, tenorMonths);
    return Math.round((balanceNgn * r * factor) / (factor - 1));
  }, [purchaseMode, balanceNgn, tenorMonths]);

  const projectedAnnualRentNgn = Math.round(
    basePriceNgn * (selectedEstate.projectedYieldPct / 100)
  );

  const persistAndNavigate = (target: '/calculator' | '/inquire') => {
    saveSimulation({
      estateSlug: selectedEstate.slug,
      unitTypology: activeTypologyObj.typology,
      purchaseMode,
      depositPct: effectiveDepositPct,
      tenorMonths,
      unitPriceNgn: effectivePriceNgn,
    });
    navigate(target);
  };

  return (
    <div className="bg-[#FAF9F6]">
      {/* Asymmetric Editorial Hero */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-6">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#4A5A53]">
                Lagos &amp; Abuja · Off-Plan Residential &amp; Diaspora Investment
              </p>

              <h1
                className="font-editorial font-normal text-[#14241E] tracking-[-0.02em] leading-[1.06] max-w-2xl"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4rem)' }}
              >
                Structured residential developments built for generational
                equity.
              </h1>

              <p className="text-base lg:text-[17px] leading-[1.65] text-[#4A5A53] max-w-[60ch]">
                Kora acquires titled urban land across Ikoyi, Lekki Phase 1,
                Victoria Island, and Maitama—delivering architectural residences
                funded through ringfenced escrow milestones and built for
                enduring rental yield.
              </p>
            </div>

            <div className="pt-10 lg:pt-14 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
              <Link
                to="/developments"
                className="px-6 py-3.5 bg-[#14241E] text-[#FAF9F6] text-sm font-medium hover:bg-[#2B3F37] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <span>Explore Developments</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/inquire"
                className="py-2 text-sm font-medium text-[#14241E] hover:text-[#B58938] transition-colors inline-flex items-center gap-2 underline underline-offset-4 decoration-[#D8DDD6] hover:decoration-[#B58938] whitespace-nowrap"
              >
                <span>Request Private Briefing</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Architectural Focal Image */}
          <div className="lg:col-span-5">
            <div className="relative h-[380px] sm:h-[440px] lg:h-full lg:min-h-[500px] border border-[#D8DDD6] overflow-hidden bg-[#EEF0EC]">
              <ArchitecturalImage
                src={HERO_MEDIA.courtyard}
                alt="Kora Developments travertine courtyard arches and bronze handrail detail"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14241E]/80 via-[#14241E]/35 to-transparent p-5 sm:p-6 text-[#FAF9F6]">
                <p className="text-xs text-[#FAF9F6]/80">
                  Flagship Architectural Grammar · Ikoyi &amp; Maitama
                </p>
                <p className="font-editorial text-lg mt-0.5">
                  Honed travertine, deep shaded loggias, and enduring bronze joinery
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Capital KPI Strip — Full-Width Row Below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 lg:mt-14 border-t border-b border-[#D8DDD6] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-[#D8DDD6]"
        >
          {CAPITAL_KPIS.map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`py-6 sm:py-7 px-3 sm:px-6 ${
                idx % 2 === 1 ? 'border-l border-[#D8DDD6]' : ''
              } ${idx >= 2 ? 'lg:border-l lg:border-[#D8DDD6]' : ''} ${
                idx === 0 ? 'lg:pl-0' : ''
              } ${idx === CAPITAL_KPIS.length - 1 ? 'lg:pr-0' : ''}`}
            >
              <p className="font-editorial text-3xl sm:text-4xl text-[#14241E] tabular-nums tracking-tight">
                {kpi.value}
              </p>
              <p className="text-sm font-semibold text-[#14241E] mt-1.5">
                {kpi.label}
              </p>
              <p className="text-xs text-[#4A5A53] mt-1 leading-snug">
                {kpi.context}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Featured Developments Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D8DDD6]">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-medium text-[#B58938]">
              Active Portfolio · 2026–2028 Delivery
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#14241E] tracking-[-0.015em]">
              Current Residential Releases
            </h2>
          </div>
          <Link
            to="/developments"
            className="text-sm font-medium text-[#14241E] hover:text-[#B58938] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>Open Directory &amp; Masterplan</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {DEVELOPMENTS.map((estate, idx) => {
            const avail = getEstateAvailability(estate);
            const progress = getWeightedProgress(estate.milestones);
            const remainingPct = Math.round((avail.available / avail.total) * 100);

            return (
              <motion.article
                key={estate.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: (idx % 2) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group border border-[#D8DDD6] bg-[#FAF9F6] flex flex-col"
              >
                <Link
                  to={`/developments/${estate.slug}`}
                  className="block aspect-[4/3] w-full overflow-hidden border-b border-[#D8DDD6] bg-[#EEF0EC]"
                >
                  <ArchitecturalImage
                    src={estate.image}
                    alt={estate.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </Link>

                <div className="p-6 lg:p-7 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4A5A53]">
                    <span>{estate.district}, {estate.city}</span>
                    <span aria-hidden="true">·</span>
                    <span>{estate.titleType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Handover {estate.handover}</span>
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between gap-4">
                    <Link
                      to={`/developments/${estate.slug}`}
                      className="font-editorial text-2xl lg:text-[26px] text-[#14241E] group-hover:text-[#B58938] transition-colors leading-tight"
                    >
                      {estate.name}
                    </Link>
                    <span className="text-sm font-semibold text-[#14241E] tabular-nums whitespace-nowrap shrink-0">
                      {estate.projectedYieldPct}% yield
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#4A5A53] line-clamp-2">
                    {estate.summary}
                  </p>

                  {/* Pricing & Progress */}
                  <div className="mt-6 pt-5 border-t border-[#D8DDD6] grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[11px] text-[#4A5A53]">Guide Range</p>
                      <p className="text-base font-semibold text-[#14241E] tabular-nums mt-0.5">
                        {formatPriceRange(estate.priceMinNgn, estate.priceMaxNgn)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-[#4A5A53]">Build Completion</p>
                      <p className="text-base font-semibold text-[#14241E] tabular-nums mt-0.5">
                        {progress}% certified
                      </p>
                    </div>
                  </div>

                  {/* Remaining Unit Meter */}
                  <div className="mt-5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#4A5A53]">
                        Released Inventory Availability
                      </span>
                      <span className="font-semibold text-[#14241E] tabular-nums">
                        {avail.available} of {avail.total} remaining
                      </span>
                    </div>
                    <div className="h-[5px] w-full bg-[#EEF0EC] overflow-hidden">
                      <div
                        className="h-full bg-[#B58938] transition-all duration-300"
                        style={{ width: `${remainingPct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#4A5A53] tabular-nums">
                      <span>{avail.reserved} Reserved</span>
                      <span>{avail.sold} Sold Out</span>
                    </div>
                  </div>

                  <Link
                    to={`/developments/${estate.slug}`}
                    className="mt-6 pt-4 border-t border-[#D8DDD6] text-sm font-medium text-[#14241E] hover:text-[#B58938] inline-flex items-center justify-between transition-colors"
                  >
                    <span>Inspect units &amp; floorplans</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Interactive Quick-Launch Payment Snapshot */}
      <section className="border-t border-b border-[#D8DDD6] bg-[#EEF0EC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            {/* Left Intro & Inputs */}
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#B58938]">
                  Quick-Launch Payment Snapshot
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#14241E] tracking-[-0.015em]">
                  Model Your Equity Schedule
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5A53] max-w-xl">
                  Configure an indicative acquisition structure across our four
                  active sites. Your parameters persist in your buyer dossier
                  when continuing to the full calculator or advisory desk.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                {/* Estate selector */}
                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#14241E]">
                    Development
                  </span>
                  <select
                    value={selectedEstateSlug}
                    onChange={(e) => handleEstateChange(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#D8DDD6] text-sm text-[#14241E] focus:border-[#14241E] focus:outline-none"
                  >
                    {DEVELOPMENTS.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.name} ({d.district})
                      </option>
                    ))}
                  </select>
                </label>

                {/* Unit typology selector */}
                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#14241E]">
                    Unit Typology
                  </span>
                  <select
                    value={activeTypologyObj.typology}
                    onChange={(e) => setSelectedTypology(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#D8DDD6] text-sm text-[#14241E] focus:border-[#14241E] focus:outline-none"
                  >
                    {typologyOptions.map((opt) => (
                      <option key={opt.typology} value={opt.typology}>
                        {opt.typology} — from{' '}
                        {formatPrice(opt.minPriceNgn, { compact: true })}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Purchase Mode Segmented Buttons */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#14241E] block">
                  Purchase Structure
                </span>
                <div className="grid grid-cols-3 border border-[#D8DDD6] bg-[#FAF9F6] p-1">
                  {PURCHASE_MODES.map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => handleModeChange(mode)}
                      className={`py-2.5 px-2 text-xs font-medium transition-colors whitespace-nowrap truncate ${
                        purchaseMode === mode
                          ? 'bg-[#14241E] text-[#FAF9F6]'
                          : 'text-[#4A5A53] hover:text-[#14241E]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Deposit % Slider & Tenor Selector */}
              {purchaseMode !== 'Outright' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#14241E]">
                        Initial Deposit
                      </span>
                      <span className="font-semibold text-[#14241E] tabular-nums">
                        {depositPct}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={purchaseMode === 'Milestone Plan' ? 70 : 60}
                      step={5}
                      value={depositPct}
                      onChange={(e) => setDepositPct(Number(e.target.value))}
                      className="kora-range"
                    />
                    <div className="flex justify-between text-[11px] text-[#4A5A53] tabular-nums">
                      <span>20%</span>
                      <span>
                        {purchaseMode === 'Milestone Plan' ? '70%' : '60%'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-medium text-[#14241E] block">
                      Payment Tenor
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TENOR_OPTIONS[purchaseMode].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setTenorMonths(m)}
                          className={`px-3.5 py-2 text-xs font-medium tabular-nums border transition-colors ${
                            tenorMonths === m
                              ? 'border-[#14241E] bg-[#14241E] text-[#FAF9F6]'
                              : 'border-[#D8DDD6] bg-[#FAF9F6] text-[#4A5A53] hover:text-[#14241E]'
                          }`}
                        >
                          {m >= 60 ? `${m / 12} yrs` : `${m} mo`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-[#4A5A53] bg-[#FAF9F6] border border-[#D8DDD6] px-4 py-3 leading-relaxed">
                  Outright cash settlement includes an indicative{' '}
                  <strong className="font-semibold text-[#14241E]">
                    6% priority allocation discount
                  </strong>{' '}
                  upon contract execution and verified escrow funding.
                </p>
              )}
            </div>

            {/* Right Live Calculation Ledger */}
            <div className="lg:col-span-5 border border-[#D8DDD6] bg-[#FAF9F6] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#D8DDD6]">
                  <div>
                    <p className="text-xs text-[#4A5A53]">
                      {selectedEstate.shortName} · {activeTypologyObj.typology}
                    </p>
                    <p className="font-editorial text-2xl sm:text-3xl text-[#14241E] tabular-nums mt-1">
                      {formatPrice(effectivePriceNgn, { compact: true })}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#B58938] whitespace-nowrap">
                    {purchaseMode}
                  </span>
                </div>

                <div className="divide-y divide-[#D8DDD6] text-sm">
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <span className="text-[#4A5A53]">
                      Initial Equity Deposit ({effectiveDepositPct}%)
                    </span>
                    <span className="font-semibold text-[#14241E] tabular-nums">
                      {formatPrice(initialDepositNgn, { compact: true })}
                    </span>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <span className="text-[#4A5A53]">Remaining Balance</span>
                    <span className="font-semibold text-[#14241E] tabular-nums">
                      {formatPrice(balanceNgn, { compact: true })}
                    </span>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <span className="text-[#4A5A53]">
                      {purchaseMode === 'Outright'
                        ? 'Outright Settlement Saving'
                        : purchaseMode === 'Milestone Plan'
                          ? `Indicative Monthly (${tenorMonths} mo)`
                          : `Est. Monthly Repayment (${tenorMonths / 12} yr)`}
                    </span>
                    <span className="font-semibold text-[#14241E] tabular-nums">
                      {purchaseMode === 'Outright'
                        ? formatPrice(basePriceNgn - outrightDiscountedNgn, {
                            compact: true,
                          })
                        : formatPrice(monthlyObligationNgn)}
                    </span>
                  </div>
                  <div className="py-3.5 flex items-baseline justify-between gap-4">
                    <span className="text-[#4A5A53]">
                      Projected Annual Rent ({selectedEstate.projectedYieldPct}%)
                    </span>
                    <span className="font-semibold text-[#14241E] tabular-nums">
                      {formatPrice(projectedAnnualRentNgn, { compact: true })} / yr
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => persistAndNavigate('/calculator')}
                  className="w-full py-3.5 px-5 bg-[#14241E] text-[#FAF9F6] text-sm font-medium hover:bg-[#2B3F37] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Open Full Payment Calculator</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => persistAndNavigate('/inquire')}
                  className="w-full py-3 px-5 border border-[#14241E] text-[#14241E] text-sm font-medium hover:bg-[#EEF0EC] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Save &amp; Send to Advisory Desk</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Executive Thesis Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 border border-[#D8DDD6] overflow-hidden bg-[#EEF0EC] min-h-[320px]"
          >
            <ArchitecturalImage
              src={HERO_MEDIA.interior}
              alt="Kora Developments penthouse interior featuring honed travertine, walnut millwork, and brushed brass lighting"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center space-y-8"
          >
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#B58938]">
                Executive Investment Thesis
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#14241E] tracking-[-0.015em] leading-[1.15]">
                Discipline before concrete. Proof before capital calls.
              </h2>
            </div>

            <div className="divide-y divide-[#D8DDD6] border-t border-b border-[#D8DDD6]">
              {EXECUTIVE_THESIS.map((pillar) => (
                <div key={pillar.number} className="py-5 sm:py-6 flex gap-5">
                  <span className="text-xs font-semibold tabular-nums text-[#B58938] pt-1 shrink-0">
                    {pillar.number}.
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-editorial text-xl text-[#14241E]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4A5A53]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/track-record"
                className="text-sm font-medium text-[#14241E] hover:text-[#B58938] transition-colors inline-flex items-center gap-2 underline underline-offset-4 decoration-[#D8DDD6]"
              >
                <span>Review Delivered Track Record</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/advisory"
                className="text-sm font-medium text-[#14241E] hover:text-[#B58938] transition-colors inline-flex items-center gap-2 underline underline-offset-4 decoration-[#D8DDD6]"
              >
                <span>Diaspora Structuring Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
