import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { Gift } from './gifts';
import {
  StoreData,
  Contact,
  loadStore,
  saveStore,
  addSentGift,
  SentGift,
  refreshDailyStars,
  DAILY_STAR_LIMIT,
  getNextResetAt,
  deserializeStore,
  serializeStore,
  STORAGE_KEY,
} from './store';

interface NewContact {
  name: string;
  username?: string;
  emoji: string;
  bio: string;
  accent: string;
  theme: string;
  customEmoji: string;
  online: boolean;
}

interface StoreContextValue {
  data: StoreData;
  sendGift: (gift: Gift, contact: Contact, message: string) => boolean;
  updateProfile: (patch: Partial<StoreData['profile']>) => void;
  updateContact: (id: string, patch: Partial<Contact>) => void;
  createContact: (contact: NewContact) => void;
  removeContact: (id: string) => void;
  resetAll: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoreData>(() => loadStore());

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!mounted || !raw) return;
        const stored = deserializeStore(raw);
        if (stored) setData(refreshDailyStars(stored));
      })
      .catch(() => undefined);
    return () => {
      mounted = false;
    };
  }, []);

  const commit = (next: StoreData) => {
    const refreshed = refreshDailyStars(next);
    saveStore(refreshed);
    setData(refreshed);
    void AsyncStorage.setItem(STORAGE_KEY, serializeStore(refreshed)).catch(() => undefined);
  };

  const value = useMemo<StoreContextValue>(
    () => ({
      data,
      sendGift: (gift, contact, message) => {
        const current = refreshDailyStars(data);
        if (!current.profile.premium && current.profile.balance < gift.price) return false;
        const next = addSentGift(current, gift, contact, message);
        const badges = new Set(next.unlockedBadges);
        if (next.history.length >= 1) badges.add('first-gift');
        if (next.history.length >= 10) badges.add('ten-gifts');
        if (next.profile.nftGiftsSent >= 1) badges.add('first-nft');
        if (next.profile.nftGiftsSent >= 5) badges.add('five-nft');
        commit({ ...next, unlockedBadges: [...badges] });
        return true;
      },
      updateProfile: (patch) => {
        const profile = { ...data.profile, ...patch };
        if (patch.premium === true) {
          profile.balance = Infinity;
          profile.starsResetAt = null;
        }
        commit({ ...data, profile });
      },
      updateContact: (id, patch) =>
        commit({ ...data, contacts: data.contacts.map((contact) => (contact.id === id ? { ...contact, ...patch } : contact)) }),
      createContact: (contact) => {
        const nextContact: Contact = { ...contact, id: `custom-${Date.now()}`, isCustom: true };
        commit({ ...data, contacts: [nextContact, ...data.contacts] });
      },
      removeContact: (id) => commit({ ...data, contacts: data.contacts.filter((contact) => contact.id !== id) }),
      resetAll: () =>
        commit({
          ...loadStore(),
          profile: {
            ...loadStore().profile,
            premium: false,
            premiumActivatedAt: null,
            nftGiftsSent: 0,
            balance: DAILY_STAR_LIMIT,
            starsResetAt: getNextResetAt(),
          },
          history: [],
          unlockedBadges: [],
        }),
    }),
    [data]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

export type { SentGift };
