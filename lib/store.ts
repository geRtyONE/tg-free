import { Gift } from './gifts';

export const DAILY_STAR_LIMIT = 5000;

export interface SentGift {
  id: string;
  giftId: string;
  recipientId: string;
  recipientName: string;
  message: string;
  sentAt: number;
  isNft: boolean;
}

export interface Contact {
  id: string;
  name: string;
  username?: string;
  emoji: string;
  bio: string;
  accent: string;
  theme: string;
  customEmoji: string;
  online: boolean;
  isCustom?: boolean;
}

export interface ProfileState {
  name: string;
  bio: string;
  emoji: string;
  accent: string;
  banner: string;
  premium: boolean;
  premiumActivatedAt: number | null;
  nftGiftsSent: number;
  balance: number;
  starsResetAt: number | null;
}

export interface PremiumFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const PREMIUM_FEATURES: PremiumFeature[] = [
  { id: 'limits', title: 'Удвоенные лимиты', description: 'Больше возможностей каждый день', icon: '∞' },
  { id: 'last-seen', title: 'Точное время захода', description: 'Показывать время последнего посещения', icon: '◷' },
  { id: 'voice', title: 'Распознавание голоса', description: 'Превращать голосовые в текст', icon: '◉' },
  { id: 'speed', title: 'Ускоренная загрузка', description: 'Приоритетная загрузка подарков', icon: '↯' },
  { id: 'translate', title: 'Перевод в реальном времени', description: 'Понимать сообщения на любом языке', icon: '文' },
  { id: 'animated-status', title: 'Анимированные статусы', description: 'Живые статусы и эмодзи', icon: '✦' },
  { id: 'profile', title: 'Расширенный профиль', description: 'Больше вариантов имени и оформления', icon: '◉' },
  { id: 'wallpapers', title: 'Обои для себя и собеседника', description: 'Персональные обои для каждого чата', icon: '▦' },
  { id: 'subscriber-badge', title: 'Значок подписчика', description: 'Особый значок рядом с именем', icon: '♢' },
  { id: 'paid-messages', title: 'Платные сообщения', description: 'Получать звёзды за входящие сообщения', icon: '★' },
  { id: 'protect-content', title: 'Запрет копирования', description: 'Защищать содержимое профиля и чата', icon: '◆' },
  { id: 'no-ads', title: 'Без рекламы', description: 'Никаких рекламных вставок', icon: '⊘' },
  { id: 'exclusive-reactions', title: 'Эксклюзивные реакции', description: 'Больше реакций под сообщениями', icon: '♥' },
  { id: 'unlimited-reactions', title: 'Реакции без границ', description: 'Использовать несколько реакций сразу', icon: '∞' },
  { id: 'video-avatar', title: 'Активное видео-аватар', description: 'Живой профиль вместо статичного фото', icon: '▶' },
  { id: 'stickers', title: 'Эксклюзивные стикеры', description: 'Премиальная коллекция стикеров', icon: '✚' },
  { id: 'formatting', title: 'Расширенное форматирование', description: 'Больше вариантов оформления текста', icon: 'T' },
  { id: 'task-lists', title: 'Списки задач', description: 'Сохранять планы прямо в профиле', icon: '☑' },
];

export const DEFAULT_CONTACTS: Contact[] = [
  { id: 'c1', name: 'Аня Соколова', username: 'anya_sokolova', emoji: '🌸', bio: 'Люблю цветы и рассветы', accent: '#FF6B9D', theme: 'Нежность', customEmoji: '💖', online: true },
  { id: 'c2', name: 'Макс Петров', username: 'max_games', emoji: '🎮', bio: 'Геймер, стример, кофеман', accent: '#4DD8FF', theme: 'Космос', customEmoji: '🚀', online: false },
  { id: 'c3', name: 'Лиза Ким', username: 'liza_art', emoji: '🎨', bio: 'Рисую каждый день', accent: '#9775FA', theme: 'Ретро', customEmoji: '🖼️', online: true },
  { id: 'c4', name: 'Дядя Витя', username: 'vitya_auto', emoji: '🚗', bio: 'Механик с 20-летним стажем', accent: '#FFA94D', theme: 'Классика', customEmoji: '🔧', online: false },
  { id: 'c5', name: 'Катя Морозова', username: 'katya_winter', emoji: '❄️', bio: 'Зима — моё время года', accent: '#74C0FC', theme: 'Лёд', customEmoji: '🧊', online: true },
];

export function getNextResetAt(now: number = Date.now()): number {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next.getTime();
}

export function createDefaultProfile(): ProfileState {
  return {
    name: 'Ты',
    bio: 'Твой профиль в TG FREE',
    emoji: '🙂',
    accent: '#2EA6FF',
    banner: 'Небо',
    premium: false,
    premiumActivatedAt: null,
    nftGiftsSent: 0,
    balance: DAILY_STAR_LIMIT,
    starsResetAt: getNextResetAt(),
  };
}

export const DEFAULT_PROFILE: ProfileState = createDefaultProfile();

export const ACCENT_COLORS = ['#2EA6FF', '#FF6B9D', '#4DD8FF', '#63E6BE', '#FFA94D', '#9775FA', '#FF5C5C', '#FFD43B'];
export const BANNER_THEMES = ['Небо', 'Космос', 'Закат', 'Лес', 'Океан', 'Ночь', 'Лава', 'Сакура'];
export const PROFILE_EMOJIS = ['🙂', '😎', '🥳', '🦄', '🐱', '🐼', '🦊', '👽', '🤖', '🔥', '💎', '⭐'];

export interface StoreData {
  profile: ProfileState;
  contacts: Contact[];
  history: SentGift[];
  unlockedBadges: string[];
}

export const STORAGE_KEY = 'tgfree-data-v1';
let cache: StoreData | null = null;

function defaultData(): StoreData {
  return {
    profile: createDefaultProfile(),
    contacts: DEFAULT_CONTACTS.map((contact) => ({ ...contact })),
    history: [],
    unlockedBadges: [],
  };
}

export function refreshDailyStars(data: StoreData, now: number = Date.now()): StoreData {
  if (data.profile.premium) {
    return { ...data, profile: { ...data.profile, balance: Infinity, starsResetAt: null } };
  }
  if (!data.profile.starsResetAt || now >= data.profile.starsResetAt || data.profile.balance > DAILY_STAR_LIMIT || data.profile.balance === Infinity) {
    return { ...data, profile: { ...data.profile, balance: DAILY_STAR_LIMIT, starsResetAt: getNextResetAt(now) } };
  }
  return data;
}

export function deserializeStore(raw: string): StoreData | null {
  try {
    const parsed = JSON.parse(raw) as StoreData;
    return {
      ...defaultData(),
      ...parsed,
      profile: { ...createDefaultProfile(), ...parsed.profile, balance: parsed.profile.balance === -1 ? Infinity : parsed.profile.balance },
    };
  } catch {
    return null;
  }
}

export function serializeStore(data: StoreData): string {
  return JSON.stringify({ ...data, profile: { ...data.profile, balance: Number.isFinite(data.profile.balance) ? data.profile.balance : -1 } });
}

export function loadStore(): StoreData {
  if (cache) return refreshDailyStars(cache);
  const raw = (globalThis as { __TGFREE_STORAGE__?: Record<string, string> }).__TGFREE_STORAGE__;
  const stored = raw?.[STORAGE_KEY] ? deserializeStore(raw[STORAGE_KEY]) : null;
  cache = stored ?? defaultData();
  return refreshDailyStars(cache);
}

export function formatStars(balance: number): string {
  return balance === Infinity ? '∞' : balance.toLocaleString('ru');
}

export function formatResetTime(timestamp: number | null): string {
  if (!timestamp) return 'без лимита';
  return new Date(timestamp).toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' });
}

export function saveStore(data: StoreData): void {
  cache = data;
  try {
    const storage = (globalThis as { __TGFREE_STORAGE__?: Record<string, string> }).__TGFREE_STORAGE__;
    if (storage) {
      storage[STORAGE_KEY] = serializeStore(data);
    }
  } catch {
    // storage unavailable, keep in-memory
  }
}

export function addSentGift(data: StoreData, gift: Gift, contact: Contact, message: string): StoreData {
  const entry: SentGift = {
    id: `g-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    giftId: gift.id,
    recipientId: contact.id,
    recipientName: contact.name,
    message,
    sentAt: Date.now(),
    isNft: gift.category === 'nft',
  };
  return {
    ...data,
    history: [entry, ...data.history],
    profile: {
      ...data.profile,
      balance: data.profile.premium ? Infinity : Math.max(0, data.profile.balance - gift.price),
      nftGiftsSent: data.profile.nftGiftsSent + (gift.category === 'nft' ? 1 : 0),
    },
  };
}
