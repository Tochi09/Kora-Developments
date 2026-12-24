import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  LayoutGrid,
  Map as MapIcon,
  RotateCcw,
} from 'lucide-react';
import {
  DEVELOPMENTS,
  DeliveryStatus,
  Development,
  TitleType,
  getEstateAvailability,
  getWeightedProgress,
} from '../data/koraData';
import { useCurrency } from '../context/CurrencyContext';
import { useBuyerDossier } from '../context/BuyerDossierContext';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

type ViewMode = 'directory' | 'masterplan';

const DISTRICTS = ['All', 'Ikoyi', 'Lekki Phase 1', 'Victoria Island', 'Maitama'];
const DELIVERY_STATUSES: Array<'All' | DeliveryStatus> = [
  'All',
  'Near Completion',
  'Under Construction',
  'Foundation & Substructure',
];
const TITLE_TYPES: Array<'All' | TitleType> = [
  'All',
  'Certificate of Occupancy (C of O)',
  "Governor's Consent",
  'Federal C of O',
];

const VIEWPORT = { once: true, amount: 0.05 as const };

export function DevelopmentsPage() {
  const { formatPrice, formatPriceRange } = useCurrency();
  const { shortlistedUnitIds, toggleShortlist } = useBuyerDossier();

  const [viewMode, setViewMode] = useState<ViewMode>('directory');
  const [districtFilter, setDistrictFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | DeliveryStatus>('All');
  const [typologyFilter, setTypologyFilter] = useState<string>('All');
  const [titleFilter, setTitleFilter] = useState<'All' | TitleType>('All');
  const [selectedMasterplanSlug, setSelectedMasterplanSlug] = useState<string>(
    DEVELOPMENTS[0].slug
  );
  const [masterplanRegion, setMasterplanRegion] = useState<'All' | 'Lagos' | 'Abuja'>(
    'All'
  );

  const allTypologies = useMemo(() => {
    const set = new Set<string>();
    for (const d of DEVELOPMENTS) {
      for (const u of d.units) {
        set.add(u.typology);
      }
    }
    return ['All', ...Array.from(set)];
  }, []);

  const filteredDevelopments = useMemo(() => {
    return DEVELOPMENTS.filter((d) => {
      if (districtFilter !== 'All' && d.district !== districtFilter) return false;
      if (statusFilter !== 'All' && d.deliveryStatus !== statusFilter) return false;
      if (titleFilter !== 'All' && d.titleType !== titleFilter) return false;
      if (
        typologyFilter !== 'All' &&
        !d.units.some((u) => u.typology === typologyFilter)
      ) {
        return false;
      }
      return true;
    });
  }, [districtFilter, statusFilter, typologyFilter, titleFilter]);

  const hasActiveFilters =
    districtFilter !== 'All' ||
    statusFilter !== 'All' ||
    typologyFilter !== 'All' ||
    titleFilter !== 'All';

  const resetFilters = () => {
    setDistrictFilter('All');
    setStatusFilter('All');
    setTypologyFilter('All');
    setTitleFilter('All');
  };

  const masterplanEstates = useMemo(() => {
    return filteredDevelopments.filter((d) =>
      masterplanRegion === 'All' ? true : d.city === masterplanRegion
    );
  }, [filteredDevelopments, masterplanRegion]);

  const activeParcel: Development | undefined = useMemo(() => {
    return (
      masterplanEstates.find((d) => d.slug === selectedMasterplanSlug) ||
      masterplanEstates[0] ||
      filteredDevelopments[0]
    );
  }, [masterplanEstates, selectedMasterplanSlug, filteredDevelopments]);

  const totalMatchingUnits = useMemo(() => {
    return filteredDevelopments.reduce((acc, d) => {
      const units =
        typologyFilter === 'All'
          ? d.units
          : d.units.filter((u) => u.typology === typologyFilter);
      return acc + units.length;
    }, 0);
  }, [filteredDevelopments, typologyFilter]);

  return (
    <div className="bg-[#FAF9F6]">
      {/* Page Header */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8 lg:pt-14 lg:pb-10 border-b border-[#D8DDD6]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-medium text-[#B58938]">
              Portfolio Directory · Lagos &amp; Abuja
            </p>
            <h1
              className="font-editorial font-normal text-[#14241E] tracking-[-0.02em] leading-[1.08]"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)' }}
            >
              Active Off-Plan Developments
            </h1>
            <p className="text-sm sm:text-base text-[#4A5A53] leading-relaxed max-w-xl">
              Filter by district, statutory title, typology, or handover horizon—or
              inspect live site allocations inside our interactive masterplan block
              selector.
            </p>
          </div>

          {/* View Toggle */}
          <div
            role="group"
            aria-label="Toggle developments view mode"
            className="inline-flex border border-[#D8DDD6] bg-[#EEF0EC] p-1 self-start lg:self-end shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode('directory')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === 'directory'
                  ? 'bg-[#14241E] text-[#FAF9F6]'
                  : 'text-[#4A5A53] hover:text-[#14241E]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Editorial Directory</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('masterplan')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                viewMode === 'masterplan'
                  ? 'bg-[#14241E] text-[#FAF9F6]'
                  : 'text-[#4A5A53] hover:text-[#14241E]'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Masterplan Selector</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#D8DDD6] bg-[#EEF0EC]/65">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <label className="block space-y-1.5">
              <span className="text-[11px] font-medium text-[#4A5A53]">
                District
              </span>
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#D8DDD6] text-xs sm:text-sm text-[#14241E] focus:border-[#14241E] focus:outline-none"
              >
                {DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist === 'All' ? 'All Districts' : dist}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-[11px] font-medium text-[#4A5A53]">
                Delivery Status
              </span>
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as 'All' | DeliveryStatus)
                }
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#D8DDD6] text-xs sm:text-sm text-[#14241E] focus:border-[#14241E] focus:outline-none"
              >
                {DELIVERY_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st === 'All' ? 'All Delivery Stages' : st}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-[11px] font-medium text-[#4A5A53]">
                Unit Typology
              </span>
              <select
                value={typologyFilter}
                onChange={(e) => setTypologyFilter(e.target.value)}
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#D8DDD6] text-xs sm:text-sm text-[#14241E] focus:border-[#14241E] focus:outline-none"
              >
                {allTypologies.map((typ) => (
                  <option key={typ} value={typ}>
                    {typ === 'All' ? 'All Typologies' : typ}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-[11px] font-medium text-[#4A5A53]">
                Title Type
              </span>
              <select
                value={titleFilter}
                onChange={(e) =>
                  setTitleFilter(e.target.value as 'All' | TitleType)
                }
                className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#D8DDD6] text-xs sm:text-sm text-[#14241E] focus:border-[#14241E] focus:outline-none"
              >
                {TITLE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t === 'All' ? 'All Statutory Titles' : t}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4A5A53]">
            <p className="tabular-nums">
              Showing{' '}
              <strong className="font-semibold text-[#14241E]">
                {filteredDevelopments.length}
              </strong>{' '}
              development{filteredDevelopments.length === 1 ? '' : 's'} ·{' '}
              <strong className="font-semibold text-[#14241E]">
                {totalMatchingUnits}
              </strong>{' '}
              matching unit{totalMatchingUnits === 1 ? '' : 's'}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14241E] hover:text-[#B58938] underline underline-offset-4"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
        {filteredDevelopments.length === 0 ? (
          <div className="border border-[#D8DDD6] bg-[#EEF0EC]/40 py-20 px-6 text-center">
            <h2 className="font-editorial text-2xl text-[#14241E] mb-2">
              No developments match those criteria
            </h2>
            <p className="text-sm text-[#4A5A53] mb-6">
              Adjust your district, delivery stage, typology, or title filter to
              view available inventory.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 bg-[#14241E] text-[#FAF9F6] text-xs font-medium hover:bg-[#2B3F37] transition-colors"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {viewMode === 'directory' ? (
              <motion.div
                key="directory-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-10"
              >
                {filteredDevelopments.map((estate, idx) => {
                  const avail = getEstateAvailability(estate);
                  const progress = getWeightedProgress(estate.milestones);
                  const isReversed = idx % 2 === 1;
                  const matchingTypologyCount =
                    typologyFilter === 'All'
                      ? estate.units.length
                      : estate.units.filter((u) => u.typology === typologyFilter)
                          .length;

                  return (
                    <motion.article
                      key={estate.slug}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-1 lg:grid-cols-12 border border-[#D8DDD6] bg-[#FAF9F6] items-stretch"
                    >
                      <Link
                        to={`/developments/${estate.slug}`}
                        className={`lg:col-span-6 overflow-hidden bg-[#EEF0EC] block min-h-[280px] lg:min-h-[380px] ${
                          isReversed
                            ? 'lg:order-2 lg:border-l border-b lg:border-b-0 border-[#D8DDD6]'
                            : 'lg:border-r border-b lg:border-b-0 border-[#D8DDD6]'
                        }`}
                      >
                        <ArchitecturalImage
                          src={estate.image}
                          alt={estate.name}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.025]"
                        />
                      </Link>

                      <div
                        className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
                          isReversed ? 'lg:order-1' : ''
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4A5A53]">
                            <span>{estate.district}, {estate.city}</span>
                            <span aria-hidden="true">·</span>
                            <span>{estate.deliveryStatus}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{estate.titleType}</span>
                          </div>

                          <h2 className="font-editorial text-2xl sm:text-3xl text-[#14241E] mt-2 leading-tight">
                            <Link
                              to={`/developments/${estate.slug}`}
                              className="hover:text-[#B58938] transition-colors"
                            >
                              {estate.name}
                            </Link>
                          </h2>

                          <p className="text-sm text-[#4A5A53] leading-relaxed mt-3 max-w-xl">
                            {estate.summary}
                          </p>

                          <div className="mt-6 pt-5 border-t border-[#D8DDD6] grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div>
                              <p className="text-[11px] text-[#4A5A53]">
                                Guide Price Range
                              </p>
                              <p className="text-sm sm:text-base font-semibold text-[#14241E] tabular-nums mt-0.5">
                                {formatPriceRange(
                                  estate.priceMinNgn,
                                  estate.priceMaxNgn
                                )}
                              </p>
                            </div>
                            <div>
                              <p className="text-[11px] text-[#4A5A53]">
                                Projected Yield
                              </p>
                              <p className="text-sm sm:text-base font-semibold text-[#14241E] tabular-nums mt-0.5">
                                {estate.projectedYieldPct}% gross / yr
                              </p>
                            </div>
                            <div>
                              <p className="text-[11px] text-[#4A5A53]">
                                Target Handover
                              </p>
                              <p className="text-sm sm:text-base font-semibold text-[#14241E] tabular-nums mt-0.5">
                                {estate.handover}
                              </p>
                            </div>
                          </div>

                          {/* Progress & Unit Availability Row */}
                          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-xs">
                                <span className="text-[#4A5A53]">
                                  Weighted Build Progress
                                </span>
                                <span className="font-semibold text-[#14241E] tabular-nums">
                                  {progress}%
                                </span>
                              </div>
                              <div className="h-[5px] bg-[#EEF0EC]">
                                <div
                                  className="h-full bg-[#14241E]"
                                  style={{ width: `${progress}%` }}
                                />
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-xs">
                                <span className="text-[#4A5A53]">
                                  Inventory ({matchingTypologyCount} shown)
                                </span>
                                <span className="font-semibold text-[#14241E] tabular-nums">
                                  {avail.available} open / {avail.reserved} res.
                                </span>
                              </div>
                              <div className="h-[5px] bg-[#EEF0EC] flex">
                                <div
                                  className="h-full bg-[#B58938]"
                                  style={{
                                    width: `${(avail.available / avail.total) * 100}%`,
                                  }}
                                />
                                <div
                                  className="h-full bg-[#14241E]/40"
                                  style={{
                                    width: `${(avail.reserved / avail.total) * 100}%`,
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-7 pt-5 border-t border-[#D8DDD6] flex flex-wrap items-center justify-between gap-4">
                          <span className="text-xs text-[#4A5A53] tabular-nums">
                            Title Ref: {estate.titleRef} · Escrow: {estate.escrowBank}
                          </span>
                          <Link
                            to={`/developments/${estate.slug}`}
                            className="px-5 py-2.5 bg-[#14241E] text-[#FAF9F6] text-xs font-medium hover:bg-[#2B3F37] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                          >
                            <span>Open Estate Dossier</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              /* Interactive Masterplan Block Selector */
              <motion.div
                key="masterplan-view"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Drafting Canvas */}
                <div className="lg:col-span-7 border border-[#D8DDD6] bg-[#EEF0EC]/50 p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#D8DDD6]">
                    <div>
                      <p className="text-xs font-medium text-[#B58938]">
                        Architectural Site Block Selector
                      </p>
                      <h2 className="font-editorial text-xl sm:text-2xl text-[#14241E] mt-0.5">
                        Select a parcel to inspect unit availability
                      </h2>
                    </div>

                    <div className="inline-flex border border-[#D8DDD6] bg-[#FAF9F6] p-0.5">
                      {(['All', 'Lagos', 'Abuja'] as const).map((reg) => (
                        <button
                          key={reg}
                          type="button"
                          onClick={() => setMasterplanRegion(reg)}
                          className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                            masterplanRegion === reg
                              ? 'bg-[#14241E] text-[#FAF9F6]'
                              : 'text-[#4A5A53] hover:text-[#14241E]'
                          }`}
                        >
                          {reg}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Architectural SVG Masterplan Board */}
                  <div className="mt-5 relative border border-[#D8DDD6] bg-[#FAF9F6] overflow-hidden">
                    <svg
                      viewBox="0 0 640 430"
                      role="img"
                      aria-label="Interactive Kora masterplan parcel map"
                      className="w-full h-auto block"
                    >
                      <defs>
                        <pattern
                          id="kora-grid"
                          width="32"
                          height="32"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 32 0 L 0 0 0 32"
                            fill="none"
                            stroke="#E8ECE7"
                            strokeWidth="0.75"
                          />
                        </pattern>
                      </defs>

                      {/* Drafting paper background & grid */}
                      <rect width="640" height="430" fill="#FAF9F6" />
                      <rect width="640" height="430" fill="url(#kora-grid)" />

                      {/* Subtle architectural zone dividers */}
                      <line
                        x1="32"
                        y1="400"
                        x2="608"
                        y2="400"
                        stroke="#D8DDD6"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <text
                        x="36"
                        y="32"
                        fontSize="10"
                        fill="#4A5A53"
                        letterSpacing="0.08em"
                      >
                        CORRIDOR PARCEL SCHEMATIC · NOT TO GEOGRAPHIC SCALE
                      </text>

                      {/* Decorative lagoon water contour line */}
                      <path
                        d="M 20 385 Q 190 350, 340 378 T 620 355"
                        fill="none"
                        stroke="#C6D1CC"
                        strokeWidth="1.5"
                      />
                      <text
                        x="475"
                        y="388"
                        fontSize="9.5"
                        fill="#697A73"
                        fontStyle="italic"
                      >
                        Lagos Lagoon Datum / Maitama Ridge
                      </text>

                      {/* Compass indicator */}
                      <g transform="translate(592, 42)">
                        <circle
                          cx="0"
                          cy="0"
                          r="16"
                          fill="#FAF9F6"
                          stroke="#D8DDD6"
                        />
                        <line
                          x1="0"
                          y1="10"
                          x2="0"
                          y2="-10"
                          stroke="#14241E"
                          strokeWidth="1.2"
                        />
                        <polygon points="0,-11 -3,-5 3,-5" fill="#B58938" />
                        <text
                          x="0"
                          y="26"
                          fontSize="8.5"
                          textAnchor="middle"
                          fill="#4A5A53"
                        >
                          N
                        </text>
                      </g>

                      {/* Clickable Site Blocks — neatly laid out as 2x2 architectural parcel grid */}
                      {masterplanEstates.map((estate, idx) => {
                        const col = idx % 2;
                        const row = Math.floor(idx / 2);
                        const x = col === 0 ? 44 : 334;
                        const y = row === 0 ? 64 : 230;
                        const w = 262;
                        const h = 142;
                        const isSelected = activeParcel?.slug === estate.slug;
                        const avail = getEstateAvailability(estate);

                        return (
                          <g
                            key={estate.slug}
                            onClick={() => setSelectedMasterplanSlug(estate.slug)}
                            style={{ cursor: 'pointer' }}
                            role="button"
                            tabIndex={0}
                            aria-label={`Select ${estate.name}, ${avail.available} of ${avail.total} available`}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedMasterplanSlug(estate.slug);
                              }
                            }}
                          >
                            {/* Outer setback frame */}
                            <rect
                              x={x}
                              y={y}
                              width={w}
                              height={h}
                              fill={isSelected ? '#EEF0EC' : '#FAF9F6'}
                              stroke={isSelected ? '#14241E' : '#B8C0B6'}
                              strokeWidth={isSelected ? 2 : 1}
                              strokeDasharray={isSelected ? 'none' : '4 3'}
                            />

                            {/* Inner footprint header */}
                            <text
                              x={x + 14}
                              y={y + 22}
                              fontSize="9.5"
                              fill={isSelected ? '#B58938' : '#4A5A53'}
                              fontWeight="600"
                            >
                              {estate.masterplan.plotCode} · {estate.district.toUpperCase()}
                            </text>
                            <text
                              x={x + 14}
                              y={y + 42}
                              fontSize="15"
                              fontFamily="Fraunces, Georgia, serif"
                              fill="#14241E"
                              fontWeight="500"
                            >
                              {estate.shortName}
                            </text>
                            <text
                              x={x + 14}
                              y={y + 58}
                              fontSize="10"
                              fill="#4A5A53"
                            >
                              {estate.masterplan.storeys} · {avail.available}/{avail.total} available · {estate.handover}
                            </text>

                            {/* Individual architectural unit cells */}
                            {estate.units.map((u, uIdx) => {
                              const cellW = 36;
                              const cellH = 38;
                              const gap = 4;
                              const cx = x + 14 + uIdx * (cellW + gap);
                              const cy = y + 74;
                              const fill =
                                u.status === 'Available'
                                  ? isSelected
                                    ? '#14241E'
                                    : '#2B3F37'
                                  : u.status === 'Reserved'
                                    ? '#B58938'
                                    : '#D8DDD6';
                              const textFill =
                                u.status === 'Sold Out' ? '#4A5A53' : '#FAF9F6';

                              return (
                                <g key={u.id}>
                                  <rect
                                    x={cx}
                                    y={cy}
                                    width={cellW}
                                    height={cellH}
                                    fill={fill}
                                  />
                                  <text
                                    x={cx + cellW / 2}
                                    y={cy + 22}
                                    textAnchor="middle"
                                    fontSize="7.5"
                                    fontWeight="600"
                                    fill={textFill}
                                  >
                                    {u.unitCode.split('-')[1]}
                                  </text>
                                </g>
                              );
                            })}

                            {/* Plot footer line */}
                            <text
                              x={x + 14}
                              y={y + 129}
                              fontSize="9.5"
                              fill="#4A5A53"
                            >
                              {estate.masterplan.plotAreaSqm.toLocaleString()} sqm site · Coverage {estate.masterplan.coverageRatio}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    {/* Architectural Legend */}
                    <div className="px-4 py-3 border-t border-[#D8DDD6] bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#4A5A53]">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-3 bg-[#14241E] inline-block" />
                          Available
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-3 bg-[#B58938] inline-block" />
                          Reserved
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-3 bg-[#D8DDD6] inline-block" />
                          Sold Out
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-[#B58938]" />
                        Click any block to inspect
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Selected Parcel Inspector */}
                {activeParcel && (
                  <div className="lg:col-span-5 border border-[#D8DDD6] bg-[#FAF9F6] flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden border-b border-[#D8DDD6] bg-[#EEF0EC]">
                      <ArchitecturalImage
                        src={activeParcel.image}
                        alt={activeParcel.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-6 space-y-5">
                      <div>
                        <p className="text-xs text-[#4A5A53]">
                          {activeParcel.masterplan.plotCode} ·{' '}
                          {activeParcel.masterplan.zoneLabel}
                        </p>
                        <h3 className="font-editorial text-2xl text-[#14241E] mt-1">
                          {activeParcel.name}
                        </h3>
                        <p className="text-xs text-[#4A5A53] mt-1">
                          {activeParcel.titleType} · Handover {activeParcel.handover}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-[#D8DDD6] text-xs">
                        <div>
                          <span className="text-[#4A5A53] block">Guide Range</span>
                          <span className="text-sm font-semibold text-[#14241E] tabular-nums mt-0.5 block">
                            {formatPriceRange(
                              activeParcel.priceMinNgn,
                              activeParcel.priceMaxNgn
                            )}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#4A5A53] block">Build Progress</span>
                          <span className="text-sm font-semibold text-[#14241E] tabular-nums mt-0.5 block">
                            {getWeightedProgress(activeParcel.milestones)}% certified
                          </span>
                        </div>
                        <div>
                          <span className="text-[#4A5A53] block">Site Area</span>
                          <span className="text-sm font-semibold text-[#14241E] tabular-nums mt-0.5 block">
                            {activeParcel.masterplan.plotAreaSqm.toLocaleString()} sqm
                          </span>
                        </div>
                        <div>
                          <span className="text-[#4A5A53] block">Projected Yield</span>
                          <span className="text-sm font-semibold text-[#14241E] tabular-nums mt-0.5 block">
                            {activeParcel.projectedYieldPct}% / yr
                          </span>
                        </div>
                      </div>

                      {/* Quick Unit List */}
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-[#14241E]">
                          Live Unit Allocation
                        </p>
                        <div className="divide-y divide-[#D8DDD6] border-t border-b border-[#D8DDD6]">
                          {activeParcel.units.map((u) => {
                            const saved = shortlistedUnitIds.includes(u.id);
                            return (
                              <div
                                key={u.id}
                                className="py-2.5 flex items-center justify-between gap-2 text-xs"
                              >
                                <div className="min-w-0">
                                  <span className="font-semibold text-[#14241E] tabular-nums">
                                    {u.unitCode}
                                  </span>
                                  <span className="text-[#4A5A53] ml-2">
                                    {u.typology}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3 shrink-0">
                                  <span className="tabular-nums text-[#14241E] font-medium">
                                    {formatPrice(u.priceNgn, { compact: true })}
                                  </span>
                                  <span
                                    className={`w-16 text-right ${
                                      u.status === 'Available'
                                        ? 'text-[#14241E] font-medium'
                                        : u.status === 'Reserved'
                                          ? 'text-[#936D28]'
                                          : 'text-[#4A5A53]'
                                    }`}
                                  >
                                    {u.status}
                                  </span>
                                  {u.status !== 'Sold Out' && (
                                    <button
                                      type="button"
                                      onClick={() => toggleShortlist(u.id)}
                                      className={`text-[11px] underline underline-offset-2 whitespace-nowrap ${
                                        saved
                                          ? 'text-[#B58938] font-semibold'
                                          : 'text-[#4A5A53] hover:text-[#14241E]'
                                      }`}
                                    >
                                      {saved ? 'Saved' : 'Save'}
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <Link
                        to={`/developments/${activeParcel.slug}`}
                        className="w-full py-3.5 px-5 bg-[#14241E] text-[#FAF9F6] text-sm font-medium hover:bg-[#2B3F37] transition-colors inline-flex items-center justify-center gap-2"
                      >
                        <span>View Full Estate Dossier</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </section>
    </div>
  );
}
