import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { Gift } from './gifts';
import {
  StoreData,
  Contact,
  loadStore,
  saveStore,
  addSentGift,
  activateWinterMode,
  markContactRead,
  SentGift,
  refreshDailyStars,
  getNextResetAt,
  deserializeStore,
  serializeStore,
  STORAGE_KEY,
  WELCOME_STORAGE_KEY,
  createDefaultStore,
  generateFakePhone,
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
  markRead: (contactId: string) => void;
  resetAll: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const LEGACY_STORAGE_KEYS = ['tgfree-data-v1'];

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
        commit(addSentGift(current, gift, contact, message));
        return true;
      },
      updateProfile: (patch) => {
        let next = data;
        if (patch.winterMode === true && !data.profile.winterMode) next = activateWinterMode(data);
        const profile = { ...next.profile, ...patch };
        if (patch.premium === true) {
          profile.balance = Infinity;
          profile.starsResetAt = null;
        }
        if (patch.musicEnabled === true && !profile.winterMode) profile.musicEnabled = false;
        if (patch.welcomeSeen === true) void AsyncStorage.setItem(WELCOME_STORAGE_KEY, 'true').catch(() => undefined);
        commit({ ...next, profile });
      },
      updateContact: (id, patch) =>
        commit({ ...data, contacts: data.contacts.map((contact) => (contact.id === id ? { ...contact, ...patch } : contact)) }),
      createContact: (contact) => {
        const nextContact: Contact = {
          ...contact,
          id: `custom-${Date.now()}`,
          phone: generateFakePhone(),
          unreadCount: 0,
          isCustom: true,
        };
        commit({ ...data, contacts: [nextContact, ...data.contacts] });
      },
      removeContact: (id) => commit({ ...data, contacts: data.contacts.filter((contact) => contact.id !== id) }),
      markRead: (contactId) => commit(markContactRead(data, contactId)),
      resetAll: () => {
        const fresh = createDefaultStore();
        saveStore(fresh);
        setData(fresh);
        void AsyncStorage.multiRemove([STORAGE_KEY, WELCOME_STORAGE_KEY, ...LEGACY_STORAGE_KEYS]).catch(() => undefined);
      },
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
