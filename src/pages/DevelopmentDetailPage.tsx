import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Bookmark,
  Check,
  Lock,
  Search,
  X,
} from 'lucide-react';
import {
  EstateUnit,
  FloorplanLevel,
  UnitStatus,
  getDevelopmentBySlug,
  getEstateAvailability,
  getWeightedProgress,
} from '../data/koraData';
import { useCurrency } from '../context/CurrencyContext';
import { useBuyerDossier } from '../context/BuyerDossierContext';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

type SortKey = 'unitCode' | 'floorNumber' | 'areaSqm' | 'priceNgn';

const ROOM_TONES: Record<string, { fill: string; stroke: string }> = {
  living: { fill: '#EEF0EC', stroke: '#14241E' },
  private: { fill: '#FAF9F6', stroke: '#4A5A53' },
  service: { fill: '#E5E8E2', stroke: '#6E7C74' },
  terrace: { fill: '#F4EFE4', stroke: '#B58938' },
};

const VIEWPORT = { once: true, amount: 0.05 as const };

export function DevelopmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const estate = getDevelopmentBySlug(slug);
  const { formatPrice, formatPriceRange } = useCurrency();
  const {
    shortlistedUnitIds,
    heldUnitId,
    toggleShortlist,
    holdUnit,
    openShortlist,
    saveSimulation,
  } = useBuyerDossier();

  const [activeFloorTab, setActiveFloorTab] =
    useState<FloorplanLevel>('Ground Floor');
  const [unitSearch, setUnitSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | UnitStatus>('All');
  const [sortKey, setSortKey] = useState<SortKey>('priceNgn');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [holdModalUnit, setHoldModalUnit] = useState<EstateUnit | null>(null);
  const [holdConfirmed, setHoldConfirmed] = useState(false);

  const filteredUnits = useMemo(() => {
    if (!estate) return [];
    const q = unitSearch.trim().toLowerCase();
    const list = estate.units.filter((u) => {
      if (statusFilter !== 'All' && u.status !== statusFilter) return false;
      if (q) {
        const hay =
          `${u.unitCode} ${u.typology} ${u.floorLevel} ${u.orientation}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      let cmp = 0;
      if (typeof valA === 'number' && typeof valB === 'number') {
        cmp = valA - valB;
      } else {
        cmp = String(valA).localeCompare(String(valB));
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [estate, unitSearch, statusFilter, sortKey, sortDir]);

  if (!estate) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-24 text-center">
        <h1 className="font-editorial text-3xl text-[#14241E] mb-3">
          Development not found
        </h1>
        <p className="text-sm text-[#4A5A53] mb-6">
          The requested estate dossier does not exist in our active portfolio.
        </p>
        <Link
          to="/developments"
          className="px-5 py-3 bg-[#14241E] text-[#FAF9F6] text-sm font-medium inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Developments</span>
        </Link>
      </div>
    );
  }

  const avail = getEstateAvailability(estate);
  const weightedProgress = getWeightedProgress(estate.milestones);
  const activeFloorplan =
    estate.floorplans.find((f) => f.level === activeFloorTab) ||
    estate.floorplans[0];

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const openHoldModal = (unit: EstateUnit) => {
    setHoldConfirmed(false);
    setHoldModalUnit(unit);
  };

  const confirmHold = () => {
    if (!holdModalUnit) return;
    holdUnit(holdModalUnit.id);
    setHoldConfirmed(true);
  };

  const routeToCalculator = (unit?: EstateUnit) => {
    const target = unit || estate.units[0];
    saveSimulation({
      estateSlug: estate.slug,
      unitTypology: target.typology,
      purchaseMode: 'Milestone Plan',
      depositPct: 30,
      tenorMonths: 24,
      unitPriceNgn: target.priceNgn,
    });
    navigate('/calculator');
  };

  return (
    <div className="bg-[#FAF9F6]">
      {/* Breadcrumb & Hero Dossier Header */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12 lg:pt-10 lg:pb-16 border-b border-[#D8DDD6]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/developments"
            className="text-xs font-medium text-[#4A5A53] hover:text-[#14241E] inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Developments Directory</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#4A5A53]">
            <a href="#floorplans" className="hover:text-[#14241E]">
              Floorplans
            </a>
            <span aria-hidden="true">·</span>
            <a href="#inventory" className="hover:text-[#14241E]">
              Unit Inventory
            </a>
            <span aria-hidden="true">·</span>
            <a href="#progress" className="hover:text-[#14241E]">
              Construction
            </a>
            <span aria-hidden="true">·</span>
            <a href="#neighborhood" className="hover:text-[#14241E]">
              Neighborhood Audit
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 border border-[#D8DDD6] bg-[#EEF0EC] overflow-hidden min-h-[320px] lg:min-h-[460px]">
            <ArchitecturalImage
              src={estate.image}
              alt={estate.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4A5A53]">
                <span>{estate.district}, {estate.city}</span>
                <span aria-hidden="true">·</span>
                <span>{estate.deliveryStatus}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Handover {estate.handover}</span>
              </div>

              <h1
                className="font-editorial font-normal text-[#14241E] tracking-[-0.02em] leading-[1.08]"
                style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.15rem)' }}
              >
                {estate.name}
              </h1>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A5A53]">
                {estate.summary}
              </p>

              <p className="text-xs leading-relaxed text-[#14241E] bg-[#EEF0EC] border border-[#D8DDD6] p-4">
                <strong className="font-semibold">Investment thesis:</strong>{' '}
                {estate.thesis}
              </p>

              <div className="divide-y divide-[#D8DDD6] border-t border-b border-[#D8DDD6] text-xs sm:text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#4A5A53]">Guide Price Range</span>
                  <span className="font-semibold text-[#14241E] tabular-nums">
                    {formatPriceRange(estate.priceMinNgn, estate.priceMaxNgn)}
                  </span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#4A5A53]">Statutory Title</span>
                  <span className="font-medium text-[#14241E] text-right">
                    {estate.titleType}
                  </span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#4A5A53]">Title Reference</span>
                  <span className="font-medium text-[#14241E] tabular-nums">
                    {estate.titleRef}
                  </span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#4A5A53]">Escrow Trustee</span>
                  <span className="font-medium text-[#14241E]">
                    {estate.escrowBank}
                  </span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#4A5A53]">Projected Rental Yield</span>
                  <span className="font-semibold text-[#14241E] tabular-nums">
                    {estate.projectedYieldPct}% gross / yr
                  </span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#4A5A53]">Released Availability</span>
                  <span className="font-semibold text-[#14241E] tabular-nums">
                    {avail.available} available · {avail.reserved} reserved ·{' '}
                    {avail.sold} sold
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row gap-3">
              <a
                href="#inventory"
                className="flex-1 py-3.5 px-5 bg-[#14241E] text-[#FAF9F6] text-sm font-medium hover:bg-[#2B3F37] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Select Residence</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => routeToCalculator()}
                className="flex-1 py-3.5 px-5 border border-[#14241E] text-[#14241E] text-sm font-medium hover:bg-[#EEF0EC] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Model Payment Plan</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Live Unit Inventory Matrix */}
      <section
        id="inventory"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20 border-b border-[#D8DDD6] scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#B58938]">
                Live Unit Inventory Matrix
              </p>
              <h2 className="font-editorial text-3xl text-[#14241E]">
                Released Residences at {estate.shortName}
              </h2>
            </div>

            {/* Search & Status Filter Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#4A5A53] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={unitSearch}
                  onChange={(e) => setUnitSearch(e.target.value)}
                  placeholder="Search unit code, typology..."
                  className="h-10 pl-9 pr-3 w-full sm:w-60 bg-[#FAF9F6] border border-[#D8DDD6] text-xs sm:text-sm text-[#14241E] placeholder:text-[#4A5A53]/70 focus:border-[#14241E] focus:outline-none"
                />
              </div>

              <div className="inline-flex border border-[#D8DDD6] bg-[#EEF0EC] p-0.5">
                {(['All', 'Available', 'Reserved', 'Sold Out'] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors ${
                        statusFilter === st
                          ? 'bg-[#14241E] text-[#FAF9F6]'
                          : 'text-[#4A5A53] hover:text-[#14241E]'
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#D8DDD6]">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#EEF0EC] border-b border-[#D8DDD6] text-[11px] font-semibold text-[#4A5A53]">
                  <th className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => handleSort('unitCode')}
                      className="inline-flex items-center gap-1 hover:text-[#14241E]"
                    >
                      <span>Unit Code</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4">Typology &amp; Beds</th>
                  <th className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => handleSort('floorNumber')}
                      className="inline-flex items-center gap-1 hover:text-[#14241E]"
                    >
                      <span>Floor Level</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => handleSort('areaSqm')}
                      className="inline-flex items-center gap-1 hover:text-[#14241E]"
                    >
                      <span>Area</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4">Orientation</th>
                  <th className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('priceNgn')}
                      className="inline-flex items-center gap-1 hover:text-[#14241E] ml-auto"
                    >
                      <span>Guide Price</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8DDD6] text-xs sm:text-sm bg-[#FAF9F6]">
                {filteredUnits.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-12 px-4 text-center text-sm text-[#4A5A53]"
                    >
                      No units match the current search or status filter.
                    </td>
                  </tr>
                ) : (
                  filteredUnits.map((unit) => {
                    const isSaved = shortlistedUnitIds.includes(unit.id);
                    const isHeld = heldUnitId === unit.id;
                    const pricePerSqm = Math.round(unit.priceNgn / unit.areaSqm);

                    return (
                      <tr
                        key={unit.id}
                        className="hover:bg-[#EEF0EC]/45 transition-colors"
                      >
                        <td className="py-4 px-4 font-semibold text-[#14241E] tabular-nums whitespace-nowrap">
                          {unit.unitCode}
                          {isHeld && (
                            <span className="block text-[10px] font-medium text-[#B58938]">
                              48h Hold Active
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-[#14241E]">
                          <div>{unit.typology}</div>
                          <div className="text-[11px] text-[#4A5A53] tabular-nums">
                            {unit.bedrooms} bed · {unit.bathrooms} bath ·{' '}
                            {unit.parkingBays} bays
                          </div>
                        </td>
                        <td className="py-4 px-4 text-[#4A5A53] whitespace-nowrap">
                          {unit.floorLevel}
                        </td>
                        <td className="py-4 px-4 tabular-nums text-[#14241E] whitespace-nowrap">
                          {unit.areaSqm} sqm
                        </td>
                        <td className="py-4 px-4 text-[#4A5A53]">
                          {unit.orientation}
                        </td>
                        <td className="py-4 px-4 text-right tabular-nums whitespace-nowrap">
                          <div className="font-semibold text-[#14241E]">
                            {formatPrice(unit.priceNgn, { compact: true })}
                          </div>
                          <div className="text-[11px] text-[#4A5A53]">
                            {formatPrice(pricePerSqm, { compact: true })} / sqm
                          </div>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            className={`text-xs font-medium ${
                              unit.status === 'Available'
                                ? 'text-[#14241E]'
                                : unit.status === 'Reserved'
                                  ? 'text-[#936D28]'
                                  : 'text-[#4A5A53]'
                            }`}
                          >
                            {unit.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleShortlist(unit.id)}
                              disabled={unit.status === 'Sold Out'}
                              className={`px-3 py-1.5 text-xs font-medium border inline-flex items-center gap-1.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                                isSaved
                                  ? 'border-[#B58938] bg-[#B58938]/10 text-[#14241E]'
                                  : 'border-[#D8DDD6] text-[#4A5A53] hover:border-[#14241E] hover:text-[#14241E]'
                              }`}
                            >
                              <Bookmark
                                className={`w-3 h-3 ${
                                  isSaved ? 'fill-[#B58938] text-[#B58938]' : ''
                                }`}
                              />
                              <span>{isSaved ? 'Saved' : 'Shortlist'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => openHoldModal(unit)}
                              disabled={unit.status !== 'Available'}
                              className={`px-3 py-1.5 text-xs font-medium transition-colors inline-flex items-center gap-1.5 disabled:opacity-35 disabled:cursor-not-allowed ${
                                isHeld
                                  ? 'bg-[#B58938] text-[#FAF9F6]'
                                  : 'bg-[#14241E] text-[#FAF9F6] hover:bg-[#2B3F37]'
                              }`}
                            >
                              <Lock className="w-3 h-3" />
                              <span>{isHeld ? 'Held' : 'Hold Unit'}</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </section>

      {/* Interactive Floorplan & Spec Tabs */}
      <section
        id="floorplans"
        className="border-b border-[#D8DDD6] bg-[#EEF0EC]/55 scroll-mt-20"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D8DDD6]">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#B58938]">
                Architectural Floorplans &amp; Specifications
              </p>
              <h2 className="font-editorial text-3xl text-[#14241E]">
                Typical Floorplate Schedule
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Floorplan levels"
              className="flex flex-wrap border border-[#D8DDD6] bg-[#FAF9F6] p-1"
            >
              {estate.floorplans.map((fp) => (
                <button
                  key={fp.level}
                  type="button"
                  role="tab"
                  aria-selected={activeFloorTab === fp.level}
                  onClick={() => setActiveFloorTab(fp.level)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    activeFloorTab === fp.level
                      ? 'bg-[#14241E] text-[#FAF9F6]'
                      : 'text-[#4A5A53] hover:text-[#14241E]'
                  }`}
                >
                  {fp.level}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFloorplan.level}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              {/* Architectural Schematic Drawing */}
              <div className="lg:col-span-6 border border-[#D8DDD6] bg-[#FAF9F6] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D8DDD6] text-xs text-[#4A5A53]">
                  <span className="font-medium text-[#14241E]">
                    {activeFloorplan.level} — Schematic Plan
                  </span>
                  <span className="tabular-nums">
                    {activeFloorplan.internalSqm} sqm internal ·{' '}
                    {activeFloorplan.terraceSqm} sqm terrace
                  </span>
                </div>

                <div className="mt-4">
                  <svg
                    viewBox="0 0 390 310"
                    role="img"
                    aria-label={`${estate.name} ${activeFloorplan.level} architectural schematic`}
                    className="w-full h-auto block bg-[#FAF9F6]"
                  >
                    <rect
                      x="12"
                      y="12"
                      width="366"
                      height="286"
                      fill="none"
                      stroke="#14241E"
                      strokeWidth="1.5"
                    />
                    {activeFloorplan.schematic.map((room) => {
                      const tone = ROOM_TONES[room.tone || 'private'];
                      return (
                        <g key={room.label}>
                          <rect
                            x={room.x}
                            y={room.y}
                            width={room.w}
                            height={room.h}
                            fill={tone.fill}
                            stroke={tone.stroke}
                            strokeWidth="1"
                          />
                          <text
                            x={room.x + room.w / 2}
                            y={room.y + room.h / 2 - 4}
                            textAnchor="middle"
                            fontSize="9.5"
                            fontWeight="600"
                            fill="#14241E"
                          >
                            {room.label}
                          </text>
                          <text
                            x={room.x + room.w / 2}
                            y={room.y + room.h / 2 + 10}
                            textAnchor="middle"
                            fontSize="8.5"
                            fill="#4A5A53"
                          >
                            {room.dim}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="mt-4 pt-4 border-t border-[#D8DDD6] flex flex-wrap items-center gap-4 text-[11px] text-[#4A5A53]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 bg-[#EEF0EC] border border-[#14241E] inline-block" />
                    Living
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 bg-[#FAF9F6] border border-[#4A5A53] inline-block" />
                    Private Suites
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 bg-[#F4EFE4] border border-[#B58938] inline-block" />
                    Terrace / Loggia
                  </span>
                  <span className="ml-auto tabular-nums">
                    Ceiling: {activeFloorplan.ceilingHeightM}m clear
                  </span>
                </div>
              </div>

              {/* Room Dimensions & Specifications */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h3 className="font-editorial text-2xl text-[#14241E]">
                    {activeFloorplan.headline}
                  </h3>
                  <p className="text-sm text-[#4A5A53] leading-relaxed mt-2">
                    {activeFloorplan.summary}
                  </p>
                </div>

                <div className="border border-[#D8DDD6] bg-[#FAF9F6] overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#EEF0EC] border-b border-[#D8DDD6] text-[#4A5A53]">
                        <th className="py-2.5 px-4 font-semibold">Space</th>
                        <th className="py-2.5 px-4 font-semibold">Dimensions</th>
                        <th className="py-2.5 px-4 font-semibold text-right">
                          Area
                        </th>
                        <th className="py-2.5 px-4 font-semibold">Finish</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D8DDD6]">
                      {activeFloorplan.rooms.map((r) => (
                        <tr key={r.name}>
                          <td className="py-3 px-4 font-medium text-[#14241E]">
                            {r.name}
                          </td>
                          <td className="py-3 px-4 tabular-nums text-[#4A5A53]">
                            {r.dimensions}
                          </td>
                          <td className="py-3 px-4 tabular-nums text-right text-[#14241E]">
                            {r.areaSqm.toFixed(1)} sqm
                          </td>
                          <td className="py-3 px-4 text-[#4A5A53]">{r.finish}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#14241E]">
                    Key Architectural Specifications
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#4A5A53]">
                    {activeFloorplan.specifications.map((spec) => (
                      <li key={spec} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#B58938] shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Weighted Construction Progress */}
      <section
        id="progress"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20 border-b border-[#D8DDD6] scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#B58938]">
                Weighted Milestone Certification
              </p>
              <h2 className="font-editorial text-3xl text-[#14241E]">
                Construction Progress Ledger
              </h2>
            </div>

            <div className="text-left md:text-right">
              <p className="text-xs text-[#4A5A53]">
                Overall Weighted Completion
              </p>
              <p className="font-editorial text-4xl text-[#14241E] tabular-nums">
                {weightedProgress}%
              </p>
            </div>
          </div>

          {/* Stacked Weighted Progress Bar */}
          <div className="h-3 w-full bg-[#EEF0EC] border border-[#D8DDD6] flex overflow-hidden mb-8">
            {estate.milestones.map((m) => (
              <div
                key={m.id}
                title={`${m.phase}: ${m.completionPct}% complete (Weight ${m.weightPct}%)`}
                style={{ width: `${m.weightPct}%` }}
                className="relative h-full border-r border-[#FAF9F6] last:border-r-0"
              >
                <div
                  className={`h-full ${
                    m.status === 'Certified'
                      ? 'bg-[#14241E]'
                      : m.status === 'In Progress'
                        ? 'bg-[#B58938]'
                        : 'bg-transparent'
                  }`}
                  style={{ width: `${m.completionPct}%` }}
                />
              </div>
            ))}
          </div>

          <div className="divide-y divide-[#D8DDD6] border-t border-b border-[#D8DDD6]">
            {estate.milestones.map((m, idx) => (
              <div
                key={m.id}
                className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center text-sm"
              >
                <div className="md:col-span-4 flex items-baseline gap-3">
                  <span className="text-xs tabular-nums text-[#B58938] font-medium">
                    0{idx + 1}
                  </span>
                  <span className="font-medium text-[#14241E]">{m.phase}</span>
                </div>
                <div className="md:col-span-4 text-xs text-[#4A5A53]">
                  {m.note}
                </div>
                <div className="md:col-span-2 flex items-center gap-3">
                  <div className="flex-1 h-[4px] bg-[#EEF0EC]">
                    <div
                      className={`h-full ${
                        m.status === 'Certified'
                          ? 'bg-[#14241E]'
                          : 'bg-[#B58938]'
                      }`}
                      style={{ width: `${m.completionPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-[#14241E] w-9 text-right">
                    {m.completionPct}%
                  </span>
                </div>
                <div className="md:col-span-2 md:text-right text-xs tabular-nums">
                  <span
                    className={
                      m.status === 'Certified'
                        ? 'text-[#14241E] font-medium'
                        : m.status === 'In Progress'
                          ? 'text-[#936D28] font-medium'
                          : 'text-[#4A5A53]'
                    }
                  >
                    {m.status}
                  </span>
                  <span className="text-[#4A5A53] ml-2">
                    ({m.weightPct}% wt · {m.dateLabel})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Neighborhood & Infrastructure Audit */}
      <section
        id="neighborhood"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Proximity Metrics */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#B58938]">
                Neighborhood &amp; Connectivity Audit
              </p>
              <h2 className="font-editorial text-3xl text-[#14241E]">
                Location Proximity Matrix
              </h2>
              <p className="text-sm text-[#4A5A53]">{estate.address}</p>
            </div>

            <div className="border-t border-[#D8DDD6] divide-y divide-[#D8DDD6]">
              {estate.neighborhood.map((item) => (
                <div
                  key={item.landmark}
                  className="py-4 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#14241E]">{item.landmark}</p>
                    <p className="text-xs text-[#4A5A53] mt-0.5">
                      {item.category}
                    </p>
                  </div>
                  <div className="text-right tabular-nums shrink-0">
                    <p className="font-semibold text-[#14241E]">
                      {item.driveTime}
                    </p>
                    <p className="text-xs text-[#4A5A53]">{item.distanceKm}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Infrastructure Audit */}
          <div className="lg:col-span-5 border border-[#D8DDD6] bg-[#EEF0EC] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-medium text-[#B58938]">
                  Site Engineering &amp; Resilience
                </p>
                <h3 className="font-editorial text-2xl text-[#14241E] mt-1">
                  Core Infrastructure Audit
                </h3>
              </div>

              <ul className="space-y-3.5 text-sm text-[#14241E]">
                {estate.infrastructure.map((line) => (
                  <li key={line} className="flex items-start gap-3 leading-relaxed">
                    <Check className="w-4 h-4 text-[#B58938] shrink-0 mt-1" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 mt-8 border-t border-[#D8DDD6] space-y-3">
              <p className="text-xs text-[#4A5A53]">
                Full engineering packs, soil test reports, and statutory title
                search letters are issued to qualified buyers on inquiry.
              </p>
              <Link
                to="/inquire"
                className="w-full py-3 px-5 bg-[#14241E] text-[#FAF9F6] text-sm font-medium hover:bg-[#2B3F37] transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Request Legal &amp; Technical Pack</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 48-Hour Hold Unit Confirmation Modal */}
      <AnimatePresence>
        {holdModalUnit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setHoldModalUnit(null)}
              className="absolute inset-0 bg-[#14241E]/55 backdrop-blur-[2px]"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Provisional 48-hour unit hold confirmation"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg bg-[#FAF9F6] border border-[#D8DDD6] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setHoldModalUnit(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-9 h-9 border border-[#D8DDD6] inline-flex items-center justify-center text-[#14241E] hover:bg-[#EEF0EC]"
              >
                <X className="w-4 h-4" />
              </button>

              {!holdConfirmed ? (
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#B58938]">
                      Provisional Allocation Hold
                    </p>
                    <h3 className="font-editorial text-2xl text-[#14241E] mt-1">
                      Hold {holdModalUnit.unitCode} for 48 hours
                    </h3>
                  </div>

                  <p className="text-sm text-[#4A5A53] leading-relaxed">
                    Confirming places a non-binding 48-hour advisory hold on this
                    residence inside your local buyer dossier and automatically
                    adds it to your shortlist so you can review legal title docs
                    with counsel before escrow commitment.
                  </p>

                  <div className="divide-y divide-[#D8DDD6] border-t border-b border-[#D8DDD6] text-xs sm:text-sm">
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#4A5A53]">Development</span>
                      <span className="font-medium text-[#14241E]">
                        {estate.name}
                      </span>
                    </div>
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#4A5A53]">Residence</span>
                      <span className="font-medium text-[#14241E] tabular-nums">
                        {holdModalUnit.unitCode} · {holdModalUnit.typology}
                      </span>
                    </div>
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#4A5A53]">Area &amp; Level</span>
                      <span className="text-[#14241E] tabular-nums">
                        {holdModalUnit.areaSqm} sqm · {holdModalUnit.floorLevel}
                      </span>
                    </div>
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#4A5A53]">Guide Price</span>
                      <span className="font-semibold text-[#14241E] tabular-nums">
                        {formatPrice(holdModalUnit.priceNgn)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={confirmHold}
                      className="flex-1 py-3 px-4 bg-[#14241E] text-[#FAF9F6] text-sm font-medium hover:bg-[#2B3F37] transition-colors"
                    >
                      Confirm 48h Hold
                    </button>
                    <button
                      type="button"
                      onClick={() => setHoldModalUnit(null)}
                      className="py-3 px-4 border border-[#D8DDD6] text-[#4A5A53] text-sm font-medium hover:text-[#14241E] transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="w-11 h-11 bg-[#EEF0EC] border border-[#D8DDD6] inline-flex items-center justify-center text-[#14241E]">
                    <Check className="w-5 h-5 text-[#B58938]" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-2xl text-[#14241E]">
                      {holdModalUnit.unitCode} placed on hold
                    </h3>
                    <p className="text-sm text-[#4A5A53] mt-2 leading-relaxed">
                      This unit is now saved to your buyer dossier. Proceed to the
                      advisory desk to receive the offer letter and verified title
                      search pack, or open your shortlist drawer to compare.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setHoldModalUnit(null);
                        navigate('/inquire');
                      }}
                      className="flex-1 py-3 px-4 bg-[#14241E] text-[#FAF9F6] text-sm font-medium hover:bg-[#2B3F37] transition-colors"
                    >
                      Complete Advisory Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHoldModalUnit(null);
                        openShortlist();
                      }}
                      className="py-3 px-4 border border-[#14241E] text-[#14241E] text-sm font-medium hover:bg-[#EEF0EC] transition-colors"
                    >
                      Open Shortlist
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
