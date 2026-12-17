'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { FALLBACK_CATALOG } from '@/data/fallbackCatalog';
import { fetchLiveCatalog } from '@/services/sheetSync';
import type { CatalogBundle, Product } from '@/types/catalog';
import { buildProductInquiryText, buildZaloUrl } from '@/utils/formatters';

const COMPARE_STORAGE_KEY = 'dmnt_compare_ids_v1';
const MAX_COMPARE_ITEMS = 3;

interface ToastState {
  message: string;
  tone: 'success' | 'info';
}

interface StoreContextValue {
  catalog: CatalogBundle;
  isSyncing: boolean;
  refreshCatalog: () => Promise<void>;
  compareIds: string[];
  compareProducts: Product[];
  isInCompare: (id: string) => boolean;
  toggleCompare: (product: Product) => void;
  setCompareSlot: (slotIndex: number, productId: string | null) => void;
  setCompareIdsDirect: (ids: string[]) => void;
  clearCompare: () => void;
  copyText: (text: string) => Promise<void>;
  copyAndOpenZalo: (message: string) => void;
  contactProductZalo: (product: Product) => void;
  showToast: (message: string, tone?: 'success' | 'info') => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<CatalogBundle>(FALLBACK_CATALOG);
  const [isSyncing, setIsSyncing] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback(
    (message: string, tone: 'success' | 'info' = 'success') => {
      setToast({ message, tone });
      window.setTimeout(() => {
        setToast((curr) => (curr?.message === message ? null : curr));
      }, 3200);
    },
    [],
  );

  const loadCatalog = useCallback(async (forceRefresh = false) => {
    setIsSyncing(true);
    try {
      const next = await fetchLiveCatalog({ forceRefresh });
      setCatalog(next);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog(false);
  }, [loadCatalog]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompareIds(
            parsed.filter((id): id is string => typeof id === 'string').slice(0, MAX_COMPARE_ITEMS),
          );
        }
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  const persistCompare = useCallback((nextIds: string[]) => {
    setCompareIds(nextIds);
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(nextIds));
    } catch {
      // Ignore storage error
    }
  }, []);

  const toggleCompare = useCallback(
    (product: Product) => {
      if (compareIds.includes(product.id)) {
        const next = compareIds.filter((id) => id !== product.id);
        persistCompare(next);
        showToast(`Đã bỏ "${product.name}" khỏi danh sách so sánh`, 'info');
        return;
      }

      if (compareIds.length >= MAX_COMPARE_ITEMS) {
        showToast(
          'Chỉ so sánh tối đa 3 sản phẩm cùng lúc. Vui lòng bỏ bớt 1 máy!',
          'info',
        );
        return;
      }

      const next = [...compareIds, product.id];
      persistCompare(next);
      showToast(
        `Đã thêm "${product.name}" vào so sánh (${next.length}/3)`,
        'success',
      );
    },
    [compareIds, persistCompare, showToast],
  );

  const setCompareSlot = useCallback(
    (slotIndex: number, productId: string | null) => {
      const next = [...compareIds];
      if (!productId) {
        next.splice(slotIndex, 1);
      } else {
        const withoutDup = next.filter((id) => id !== productId);
        if (slotIndex < withoutDup.length) {
          withoutDup[slotIndex] = productId;
        } else {
          withoutDup.push(productId);
        }
        persistCompare(withoutDup.slice(0, MAX_COMPARE_ITEMS));
        return;
      }
      persistCompare(next);
    },
    [compareIds, persistCompare],
  );

  const setCompareIdsDirect = useCallback(
    (ids: string[]) => {
      const unique = Array.from(new Set(ids)).slice(0, MAX_COMPARE_ITEMS);
      setCompareIds((prev) => {
        if (
          prev.length === unique.length &&
          prev.every((id, idx) => id === unique[idx])
        ) {
          return prev;
        }
        try {
          localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(unique));
        } catch {
          // Ignore storage error
        }
        return unique;
      });
    },
    [],
  );

  const clearCompare = useCallback(() => {
    persistCompare([]);
  }, [persistCompare]);

  const copyText = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast('Đã copy tin nhắn mẫu! Bạn chỉ cần dán gửi trong Zalo.');
      } catch {
        showToast('Đã chuẩn bị mở Zalo để bạn nhắn tin trực tiếp với shop.', 'info');
      }
    },
    [showToast],
  );

  const copyAndOpenZalo = useCallback(
    (message: string) => {
      void copyText(message);
      const url = buildZaloUrl(catalog.storeInfo.zaloPhone);
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [catalog.storeInfo.zaloPhone, copyText],
  );

  const contactProductZalo = useCallback(
    (product: Product) => {
      const msg = buildProductInquiryText(product, catalog.storeInfo.storeName);
      copyAndOpenZalo(msg);
    },
    [catalog.storeInfo.storeName, copyAndOpenZalo],
  );

  const compareProducts = compareIds
    .map((id) => catalog.products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const isInCompare = useCallback(
    (id: string) => compareIds.includes(id),
    [compareIds],
  );

  return (
    <StoreContext.Provider
      value={{
        catalog,
        isSyncing,
        refreshCatalog: () => loadCatalog(true),
        compareIds,
        compareProducts,
        isInCompare,
        toggleCompare,
        setCompareSlot,
        setCompareIdsDirect,
        clearCompare,
        copyText,
        copyAndOpenZalo,
        contactProductZalo,
        showToast,
      }}
    >
      {children}

      {toast && (
        <div
          role="status"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#072B5E] text-white text-xs sm:text-sm font-semibold shadow-2xl border border-blue-400/40 flex items-center gap-2 max-w-[92vw]"
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-sky-300 shrink-0" />
          )}
          <span className="truncate">{toast.message}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}
