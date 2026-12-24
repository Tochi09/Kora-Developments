import React, { createContext, useContext, useMemo, useState } from 'react';

export type CurrencyCode = 'NGN' | 'USD' | 'GBP';

interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromNgn: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  NGN: { code: 'NGN', symbol: '₦', label: 'NGN', rateFromNgn: 1 },
  USD: { code: 'USD', symbol: '$', label: 'USD', rateFromNgn: 1 / 1600 },
  GBP: { code: 'GBP', symbol: '£', label: 'GBP', rateFromNgn: 1 / 2050 },
};

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  symbol: string;
  rateFromNgn: number;
  convertFromNgn: (amountNgn: number) => number;
  formatPrice: (amountNgn: number, options?: { compact?: boolean }) => string;
  formatPriceRange: (minNgn: number, maxNgn: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

const STORAGE_KEY = 'kora_currency_v1';

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
      if (saved && (saved === 'NGN' || saved === 'USD' || saved === 'GBP')) {
        return saved;
      }
    } catch {
      // Ignore storage failures
    }
    return 'NGN';
  });

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage failures
    }
  };

  const value = useMemo<CurrencyContextValue>(() => {
    const meta = CURRENCIES[currency];

    const convertFromNgn = (amountNgn: number) => amountNgn * meta.rateFromNgn;

    const formatPrice = (amountNgn: number, options?: { compact?: boolean }) => {
      const converted = convertFromNgn(amountNgn);
      const compact = options?.compact ?? false;

      if (compact) {
        if (Math.abs(converted) >= 1_000_000_000) {
          return `${meta.symbol}${(converted / 1_000_000_000).toFixed(2).replace(/\.00$/, '')}B`;
        }
        if (Math.abs(converted) >= 1_000_000) {
          const val = converted / 1_000_000;
          const formatted = val >= 100 ? val.toFixed(0) : val.toFixed(1).replace(/\.0$/, '');
          return `${meta.symbol}${formatted}M`;
        }
        if (Math.abs(converted) >= 1_000) {
          return `${meta.symbol}${(converted / 1_000).toFixed(0)}K`;
        }
      }

      const rounded = Math.round(converted);
      return `${meta.symbol}${rounded.toLocaleString('en-US')}`;
    };

    const formatPriceRange = (minNgn: number, maxNgn: number) => {
      return `${formatPrice(minNgn, { compact: true })} – ${formatPrice(maxNgn, { compact: true })}`;
    };

    return {
      currency,
      setCurrency,
      symbol: meta.symbol,
      rateFromNgn: meta.rateFromNgn,
      convertFromNgn,
      formatPrice,
      formatPriceRange,
    };
  }, [currency]);

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used inside CurrencyProvider');
  }
  return ctx;
}
