import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type PurchaseMode = 'Outright' | 'Milestone Plan' | 'Diaspora Mortgage';

export interface SavedSimulation {
  estateSlug: string;
  unitTypology: string;
  purchaseMode: PurchaseMode;
  depositPct: number;
  tenorMonths: number;
  unitPriceNgn: number;
  updatedAt: string;
}

interface StoredDossierState {
  shortlistedUnitIds: string[];
  heldUnitId: string | null;
  savedSimulation: SavedSimulation | null;
}

const STORAGE_KEY = 'kora_buyer_dossier_v1';

const DEFAULT_STATE: StoredDossierState = {
  shortlistedUnitIds: [],
  heldUnitId: null,
  savedSimulation: {
    estateSlug: 'ikoyi-enclave',
    unitTypology: '3-Bed Residence',
    purchaseMode: 'Milestone Plan',
    depositPct: 30,
    tenorMonths: 24,
    unitPriceNgn: 285_000_000,
    updatedAt: new Date().toISOString(),
  },
};

function readInitialState(): StoredDossierState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredDossierState>;
    return {
      shortlistedUnitIds: Array.isArray(parsed.shortlistedUnitIds)
        ? parsed.shortlistedUnitIds.filter((id): id is string => typeof id === 'string')
        : [],
      heldUnitId: typeof parsed.heldUnitId === 'string' ? parsed.heldUnitId : null,
      savedSimulation:
        parsed.savedSimulation && typeof parsed.savedSimulation === 'object'
          ? parsed.savedSimulation
          : DEFAULT_STATE.savedSimulation,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface BuyerDossierContextValue {
  shortlistedUnitIds: string[];
  heldUnitId: string | null;
  savedSimulation: SavedSimulation | null;
  isShortlistOpen: boolean;
  openShortlist: () => void;
  closeShortlist: () => void;
  toggleShortlist: (unitId: string) => void;
  removeShortlist: (unitId: string) => void;
  clearShortlist: () => void;
  isShortlisted: (unitId: string) => boolean;
  holdUnit: (unitId: string) => void;
  releaseHold: () => void;
  saveSimulation: (sim: Omit<SavedSimulation, 'updatedAt'>) => void;
}

const BuyerDossierContext = createContext<BuyerDossierContextValue | null>(null);

export function BuyerDossierProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredDossierState>(readInitialState);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const openShortlist = useCallback(() => setIsShortlistOpen(true), []);
  const closeShortlist = useCallback(() => setIsShortlistOpen(false), []);

  const toggleShortlist = useCallback((unitId: string) => {
    setState((prev) => {
      const exists = prev.shortlistedUnitIds.includes(unitId);
      const next = exists
        ? prev.shortlistedUnitIds.filter((id) => id !== unitId)
        : [...prev.shortlistedUnitIds, unitId];
      return { ...prev, shortlistedUnitIds: next };
    });
  }, []);

  const removeShortlist = useCallback((unitId: string) => {
    setState((prev) => ({
      ...prev,
      shortlistedUnitIds: prev.shortlistedUnitIds.filter((id) => id !== unitId),
    }));
  }, []);

  const clearShortlist = useCallback(() => {
    setState((prev) => ({ ...prev, shortlistedUnitIds: [] }));
  }, []);

  const isShortlisted = useCallback(
    (unitId: string) => state.shortlistedUnitIds.includes(unitId),
    [state.shortlistedUnitIds]
  );

  const holdUnit = useCallback((unitId: string) => {
    setState((prev) => ({
      ...prev,
      heldUnitId: unitId,
      shortlistedUnitIds: prev.shortlistedUnitIds.includes(unitId)
        ? prev.shortlistedUnitIds
        : [...prev.shortlistedUnitIds, unitId],
    }));
  }, []);

  const releaseHold = useCallback(() => {
    setState((prev) => ({ ...prev, heldUnitId: null }));
  }, []);

  const saveSimulation = useCallback((sim: Omit<SavedSimulation, 'updatedAt'>) => {
    setState((prev) => ({
      ...prev,
      savedSimulation: {
        ...sim,
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const value = useMemo<BuyerDossierContextValue>(
    () => ({
      shortlistedUnitIds: state.shortlistedUnitIds,
      heldUnitId: state.heldUnitId,
      savedSimulation: state.savedSimulation,
      isShortlistOpen,
      openShortlist,
      closeShortlist,
      toggleShortlist,
      removeShortlist,
      clearShortlist,
      isShortlisted,
      holdUnit,
      releaseHold,
      saveSimulation,
    }),
    [
      state,
      isShortlistOpen,
      openShortlist,
      closeShortlist,
      toggleShortlist,
      removeShortlist,
      clearShortlist,
      isShortlisted,
      holdUnit,
      releaseHold,
      saveSimulation,
    ]
  );

  return (
    <BuyerDossierContext.Provider value={value}>
      {children}
    </BuyerDossierContext.Provider>
  );
}

export function useBuyerDossier(): BuyerDossierContextValue {
  const ctx = useContext(BuyerDossierContext);
  if (!ctx) {
    throw new Error('useBuyerDossier must be used inside BuyerDossierProvider');
  }
  return ctx;
}
