import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bookmark,
  Lock,
  Menu,
  Trash2,
  X,
} from 'lucide-react';
import { CurrencyCode, useCurrency } from '../context/CurrencyContext';
import { useBuyerDossier } from '../context/BuyerDossierContext';
import { findUnitById, UnitWithEstate } from '../data/koraData';
import { ArchitecturalImage } from './ArchitecturalImage';

const NAV_ITEMS = [
  { index: '01', label: 'Overview', to: '/', end: true },
  { index: '02', label: 'Developments', to: '/developments', end: false },
  { index: '03', label: 'Construction', to: '/construction', end: false },
  { index: '04', label: 'Calculator', to: '/calculator', end: false },
  { index: '05', label: 'Advisory', to: '/advisory', end: false },
  { index: '06', label: 'Track Record', to: '/track-record', end: false },
  { index: '07', label: 'Inquire', to: '/inquire', end: false },
];

const CURRENCY_OPTIONS: CurrencyCode[] = ['NGN', 'USD', 'GBP'];

const ATTRIBUTION_URL =
  'https://wa.me/2349072534867?text=Hi%20Tochukwu%2C%20I%20need%20a%20website%20built%20and%20wanted%20to%20reach%20out';

export function Layout({ children }: { children: React.ReactNode }) {
  const { currency, setCurrency, formatPrice } = useCurrency();
  const {
    shortlistedUnitIds,
    heldUnitId,
    isShortlistOpen,
    openShortlist,
    closeShortlist,
    removeShortlist,
    clearShortlist,
    releaseHold,
  } = useBuyerDossier();

  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close drawers on route change
  useEffect(() => {
    setMobileOpen(false);
    closeShortlist();
  }, [location.pathname, closeShortlist]);

  // Body scroll lock when either drawer is open
  useEffect(() => {
    if (mobileOpen || isShortlistOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [mobileOpen, isShortlistOpen]);

  // Escape key closes active drawers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        closeShortlist();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeShortlist]);

  const savedUnits: UnitWithEstate[] = shortlistedUnitIds
    .map((id) => findUnitById(id))
    .filter((entry): entry is UnitWithEstate => entry !== null);

  const heldUnit = findUnitById(heldUnitId);

  const handleSendToInquire = () => {
    closeShortlist();
    navigate('/inquire');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14241E]">
      {/* Persistent Top Navigation */}
      <header className="sticky top-0 z-40 h-16 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#D8DDD6]">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link
            to="/"
            className="font-editorial text-xl lg:text-[22px] font-semibold tracking-tight text-[#14241E] whitespace-nowrap shrink-0"
          >
            Kora Developments
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-2.5 lg:gap-5 xl:gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1 text-[11px] lg:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#14241E]'
                      : 'text-[#4A5A53] hover:text-[#14241E]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#B58938]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop Currency Switcher */}
            <div
              role="group"
              aria-label="Select display currency"
              className="hidden md:flex items-center border border-[#D8DDD6] bg-[#EEF0EC]/70 p-0.5"
            >
              {CURRENCY_OPTIONS.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`px-1.5 lg:px-2 py-1 text-[11px] font-semibold tracking-wide tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                    currency === code
                      ? 'bg-[#14241E] text-[#FAF9F6]'
                      : 'text-[#4A5A53] hover:text-[#14241E]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Shortlist Drawer Trigger */}
            <button
              type="button"
              onClick={openShortlist}
              className="inline-flex items-center gap-1.5 px-2.5 lg:px-3.5 py-2 border border-[#14241E] bg-transparent hover:bg-[#14241E] hover:text-[#FAF9F6] text-[#14241E] text-[11px] lg:text-xs font-medium whitespace-nowrap shrink-0 transition-colors min-h-[36px]"
            >
              <Bookmark className="w-3.5 h-3.5 shrink-0" />
              <span>Shortlist</span>
              <span className="tabular-nums font-semibold">
                ({shortlistedUnitIds.length})
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D8DDD6] text-[#14241E] hover:bg-[#EEF0EC] transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">{children}</main>

      {/* Institutional Footer */}
      <footer className="border-t border-[#D8DDD6] bg-[#EEF0EC] text-[#14241E]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#D8DDD6]">
            {/* Brand Statement */}
            <div className="md:col-span-4 space-y-4">
              <Link
                to="/"
                className="font-editorial text-2xl font-semibold tracking-tight text-[#14241E] inline-block"
              >
                Kora Developments
              </Link>
              <p className="text-sm leading-relaxed text-[#4A5A53] max-w-sm">
                Institutional off-plan residential development across prime Lagos
                and Abuja corridors. Every parcel is title-verified and
                constructed under independent escrow oversight.
              </p>
              <p className="text-xs text-[#4A5A53] tabular-nums pt-2">
                RC 1489204 · Lagos · Abuja · London Diaspora Desk
              </p>
            </div>

            {/* Navigation Directory */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#14241E] font-sans">
                Directory
              </h3>
              <ul className="space-y-2.5 text-sm text-[#4A5A53]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="hover:text-[#14241E] transition-colors inline-flex items-center gap-2"
                    >
                      <span className="text-[11px] tabular-nums text-[#B58938]">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lagos Office */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#14241E] font-sans">
                Lagos Office
              </h3>
              <address className="not-italic text-sm leading-relaxed text-[#4A5A53] space-y-1">
                <p>18A Gerrard Road</p>
                <p>Old Ikoyi, Lagos</p>
                <p>Nigeria</p>
                <p className="pt-2 tabular-nums text-[#14241E]">
                  +234 (0) 201 884 9200
                </p>
                <p className="text-xs">lagos@koradevelopments.com</p>
              </address>
            </div>

            {/* Abuja Office */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#14241E] font-sans">
                Abuja Office
              </h3>
              <address className="not-italic text-sm leading-relaxed text-[#4A5A53] space-y-1">
                <p>Plot 44, Gana Street</p>
                <p>Maitama District, FCT</p>
                <p>Abuja, Nigeria</p>
                <p className="pt-2 tabular-nums text-[#14241E]">
                  +234 (0) 209 623 1140
                </p>
                <p className="text-xs">abuja@koradevelopments.com</p>
              </address>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A5A53]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>© {new Date().getFullYear()} Kora Developments Ltd.</span>
              <span aria-hidden="true">·</span>
              <span>Indicative FX: ₦1,600 / USD · ₦2,050 / GBP</span>
            </div>
            <a
              href={ATTRIBUTION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#14241E] hover:text-[#B58938] transition-colors underline underline-offset-4 decoration-[#D8DDD6] hover:decoration-[#B58938]"
            >
              Designed &amp; built by Igwebuike Tochukwu Benjamin
            </a>
          </div>
        </div>
      </footer>

      {/* Animated Mobile Slide-Over Navigation Drawer (md:hidden) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#14241E]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-[340px] bg-[#FAF9F6] border-l border-[#D8DDD6] flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#D8DDD6]">
                  <span className="font-editorial text-xl font-semibold text-[#14241E]">
                    Kora Developments
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-11 h-11 inline-flex items-center justify-center border border-[#D8DDD6] text-[#14241E]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col divide-y divide-[#D8DDD6]">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.04 * idx + 0.05,
                        duration: 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          `flex items-center justify-between py-4 min-h-[52px] transition-colors ${
                            isActive
                              ? 'text-[#14241E] font-semibold'
                              : 'text-[#4A5A53]'
                          }`
                        }
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="text-xs tabular-nums text-[#B58938] font-medium">
                            {item.index}
                          </span>
                          <span className="font-editorial text-xl">
                            {item.label}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#B58938]" />
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="pt-8 space-y-5 border-t border-[#D8DDD6]">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#4A5A53]">
                    Display Currency
                  </p>
                  <div className="grid grid-cols-3 border border-[#D8DDD6] bg-[#EEF0EC] p-1">
                    {CURRENCY_OPTIONS.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrency(code)}
                        className={`min-h-[44px] text-xs font-semibold tabular-nums transition-colors ${
                          currency === code
                            ? 'bg-[#14241E] text-[#FAF9F6]'
                            : 'text-[#4A5A53]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openShortlist();
                  }}
                  className="w-full min-h-[48px] bg-[#14241E] text-[#FAF9F6] text-sm font-medium inline-flex items-center justify-center gap-2"
                >
                  <Bookmark className="w-4 h-4" />
                  <span className="tabular-nums">
                    Open Shortlist ({shortlistedUnitIds.length})
                  </span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Slide-Over Buyer Shortlist & Comparison Drawer */}
      <AnimatePresence>
        {isShortlistOpen && (
          <div className="fixed inset-0 z-50">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeShortlist}
              className="absolute inset-0 bg-[#14241E]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Buyer Shortlist and Comparison Drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-3xl bg-[#FAF9F6] border-l border-[#D8DDD6] flex flex-col"
            >
              {/* Drawer Header */}
              <div className="px-6 py-5 border-b border-[#D8DDD6] flex items-center justify-between gap-4 shrink-0">
                <div>
                  <h2 className="font-editorial text-2xl font-medium text-[#14241E]">
                    Buyer Shortlist &amp; Comparison
                  </h2>
                  <p className="text-xs text-[#4A5A53] mt-0.5 tabular-nums">
                    {savedUnits.length} residence{savedUnits.length === 1 ? '' : 's'} saved
                    {heldUnit ? ` · ${heldUnit.unit.unitCode} on 48h advisory hold` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {savedUnits.length > 0 && (
                    <button
                      type="button"
                      onClick={clearShortlist}
                      className="text-xs text-[#4A5A53] hover:text-[#14241E] underline underline-offset-4 px-2 py-2"
                    >
                      Clear all
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={closeShortlist}
                    aria-label="Close shortlist drawer"
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#D8DDD6] text-[#14241E] hover:bg-[#EEF0EC] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Active 48h Hold Banner */}
              {heldUnit && (
                <div className="px-6 py-3.5 bg-[#EEF0EC] border-b border-[#D8DDD6] flex flex-wrap items-center justify-between gap-3 shrink-0">
                  <div className="flex items-center gap-2.5 text-sm text-[#14241E]">
                    <Lock className="w-4 h-4 text-[#B58938] shrink-0" />
                    <span>
                      Provisional hold active on{' '}
                      <strong className="font-semibold tabular-nums">
                        {heldUnit.unit.unitCode}
                      </strong>{' '}
                      ({heldUnit.estate.shortName})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={releaseHold}
                    className="text-xs text-[#4A5A53] hover:text-[#14241E] underline underline-offset-4"
                  >
                    Release hold
                  </button>
                </div>
              )}

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto px-6 py-6">
                {savedUnits.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
                    <Bookmark className="w-9 h-9 text-[#B58938] stroke-[1.25] mb-4" />
                    <h3 className="font-editorial text-xl text-[#14241E] mb-2">
                      Your dossier is currently empty
                    </h3>
                    <p className="text-sm text-[#4A5A53] max-w-sm leading-relaxed mb-6">
                      Shortlist residences from any estate inventory matrix to
                      compare pricing, floor area, yield, and handover schedules
                      side by side.
                    </p>
                    <Link
                      to="/developments"
                      onClick={closeShortlist}
                      className="px-5 py-3 bg-[#14241E] text-[#FAF9F6] text-sm font-medium hover:bg-[#2B3F37] transition-colors inline-flex items-center gap-2"
                    >
                      <span>Browse Developments</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto pb-2">
                    <div
                      className="grid gap-4 min-w-max"
                      style={{
                        gridTemplateColumns: `repeat(${Math.min(savedUnits.length, 3)}, minmax(220px, 1fr))`,
                      }}
                    >
                      {savedUnits.map(({ unit, estate }) => {
                        const isHeld = heldUnitId === unit.id;
                        const pricePerSqm = Math.round(unit.priceNgn / unit.areaSqm);
                        return (
                          <div
                            key={unit.id}
                            className="border border-[#D8DDD6] bg-[#FAF9F6] flex flex-col"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#D8DDD6] relative">
                              <ArchitecturalImage
                                src={estate.image}
                                alt={`${estate.name} ${unit.unitCode}`}
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => removeShortlist(unit.id)}
                                aria-label={`Remove ${unit.unitCode} from shortlist`}
                                className="absolute top-2.5 right-2.5 w-8 h-8 bg-[#FAF9F6]/95 border border-[#D8DDD6] inline-flex items-center justify-center text-[#14241E] hover:bg-[#14241E] hover:text-[#FAF9F6] transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="p-4 flex flex-col flex-1">
                              <div className="flex items-center justify-between gap-2 text-[11px] text-[#4A5A53]">
                                <span>{estate.district}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums font-semibold text-[#14241E]">
                                  {unit.unitCode}
                                </span>
                              </div>
                              <h3 className="font-editorial text-lg text-[#14241E] mt-1 leading-snug">
                                {estate.shortName}
                              </h3>
                              <p className="text-xs text-[#4A5A53] mt-0.5">
                                {unit.typology}
                                {isHeld ? ' · On Hold' : ''}
                              </p>

                              <div className="mt-4 pt-3 border-t border-[#D8DDD6] space-y-2.5 text-xs flex-1">
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-[#4A5A53]">Guide Price</span>
                                  <span className="font-semibold text-sm text-[#14241E] tabular-nums">
                                    {formatPrice(unit.priceNgn, { compact: true })}
                                  </span>
                                </div>
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-[#4A5A53]">Price / sqm</span>
                                  <span className="text-[#14241E] tabular-nums">
                                    {formatPrice(pricePerSqm, { compact: true })}
                                  </span>
                                </div>
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-[#4A5A53]">Internal Area</span>
                                  <span className="text-[#14241E] tabular-nums">
                                    {unit.areaSqm} sqm
                                  </span>
                                </div>
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-[#4A5A53]">Layout</span>
                                  <span className="text-[#14241E] tabular-nums">
                                    {unit.bedrooms} bed / {unit.bathrooms} bath
                                  </span>
                                </div>
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-[#4A5A53]">Orientation</span>
                                  <span className="text-[#14241E] text-right">
                                    {unit.orientation}
                                  </span>
                                </div>
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-[#4A5A53]">Handover</span>
                                  <span className="text-[#14241E] tabular-nums">
                                    {estate.handover}
                                  </span>
                                </div>
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-[#4A5A53]">Yield</span>
                                  <span className="text-[#14241E] tabular-nums">
                                    {estate.projectedYieldPct}% est.
                                  </span>
                                </div>
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="text-[#4A5A53]">Status</span>
                                  <span
                                    className={`font-medium ${
                                      unit.status === 'Available'
                                        ? 'text-[#14241E]'
                                        : unit.status === 'Reserved'
                                          ? 'text-[#936D28]'
                                          : 'text-[#4A5A53]'
                                    }`}
                                  >
                                    {unit.status}
                                  </span>
                                </div>
                              </div>

                              <Link
                                to={`/developments/${estate.slug}`}
                                onClick={closeShortlist}
                                className="mt-4 pt-3 border-t border-[#D8DDD6] text-xs font-medium text-[#14241E] hover:text-[#B58938] inline-flex items-center justify-between transition-colors"
                              >
                                <span>Inspect estate dossier</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              {savedUnits.length > 0 && (
                <div className="px-6 py-4 border-t border-[#D8DDD6] bg-[#EEF0EC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
                  <div className="text-xs text-[#4A5A53] tabular-nums">
                    Combined value:{' '}
                    <span className="font-semibold text-[#14241E] text-sm">
                      {formatPrice(
                        savedUnits.reduce((acc, s) => acc + s.unit.priceNgn, 0),
                        { compact: true }
                      )}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSendToInquire}
                    className="px-5 py-3 bg-[#14241E] text-[#FAF9F6] text-sm font-medium hover:bg-[#2B3F37] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span>Send Shortlist to Advisory</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
