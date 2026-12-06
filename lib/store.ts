import { Gift } from './gifts';

export const DAILY_STAR_LIMIT = 5000;
export const PREMIUM_NFT_REQUIREMENT = 30;
export const DAILY_STAR_BONUS = 1000;

export interface SentGift {
  id: string;
  giftId: string;
  recipientId: string;
  recipientName: string;
  message: string;
  sentAt: number;
  isNft: boolean;
}

export interface ChatMessage {
  id: string;
  contactId: string;
  text: string;
  sentByMe: boolean;
  isRead: boolean;
  sentAt: number;
  giftId?: string;
  reaction?: string;
}

export interface Contact {
  id: string;
  name: string;
  username?: string;
  phone: string;
  emoji: string;
  avatarUri?: string;
  bio: string;
  accent: string;
  theme: string;
  customEmoji: string;
  online: boolean;
  isCustom?: boolean;
  unreadCount: number;
  isEasterEgg?: boolean;
}

export interface ProfileState {
  name: string;
  bio: string;
  phone: string;
  hidePhone: boolean;
  emoji: string;
  avatarUri?: string;
  accent: string;
  banner: string;
  premium: boolean;
  premiumActivatedAt: number | null;
  nftGiftsSent: number;
  balance: number;
  starsResetAt: number | null;
  winterMode: boolean;
  musicEnabled: boolean;
  winterRewardClaimed: boolean;
  welcomeSeen: boolean;
  promoCodesUsed: string[];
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

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'winter-vibe', title: 'Зимний вайб', description: 'Включить зимний режим', icon: '❄' },
  { id: 'music-lover', title: 'Меломан', description: 'Включить Snow trac', icon: '♫' },
  { id: 'generous-soul', title: 'Щедрая душа', description: 'Подарить 30 подарков', icon: '★' },
  { id: 'vip-player', title: 'VIP-игрок', description: 'Активировать Premium', icon: '♛' },
];

export const ACCENT_COLORS = ['#2AABEE', '#FF6B9D', '#4DD8FF', '#63E6BE', '#FFA94D', '#9775FA', '#FF5C5C', '#FFD43B'];
export const BANNER_THEMES = ['Небо', 'Космос', 'Закат', 'Лес', 'Океан', 'Ночь', 'Лава', 'Сакура'];
export const PROFILE_EMOJIS = ['🙂', '😎', '🥳', '🦄', '🐱', '🐼', '🦊', '👽', '🤖', '🔥', '💎', '⭐'];

export interface StoreData {
  profile: ProfileState;
  contacts: Contact[];
  history: SentGift[];
  messages: ChatMessage[];
  customGifts: Gift[];
  unlockedBadges: string[];
}

export const STORAGE_KEY = 'giftgram-data-v11';
export const WELCOME_STORAGE_KEY = 'giftgram_winter_welcome_seen';
let cache: StoreData | null = null;

export function generateFakePhone(): string {
  const digits = Array.from({ length: 7 }, () => Math.floor(Math.random() * 10)).join('');
  return `+7 (999) ${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
}

export function formatPhone(phone: string, hidden: boolean): string {
  return hidden ? 'Номер скрыт' : phone;
}

export function getNextResetAt(now: number = Date.now()): number {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next.getTime();
}

export function createDefaultProfile(): ProfileState {
  return {
    name: 'Gift Gram',
    bio: 'Подарки для своих',
    phone: generateFakePhone(),
    hidePhone: false,
    emoji: '🙂',
    accent: '#2AABEE',
    banner: 'Небо',
    premium: false,
    premiumActivatedAt: null,
    nftGiftsSent: 0,
    balance: DAILY_STAR_LIMIT,
    starsResetAt: getNextResetAt(),
    winterMode: false,
    musicEnabled: false,
    winterRewardClaimed: false,
    welcomeSeen: false,
    promoCodesUsed: [],
  };
}

export const DEFAULT_PROFILE: ProfileState = createDefaultProfile();

function defaultData(): StoreData {
  return { profile: createDefaultProfile(), contacts: [], history: [], messages: [], customGifts: [], unlockedBadges: [] };
}

export function createDefaultStore(): StoreData {
  return defaultData();
}

export function refreshDailyStars(data: StoreData, now: number = Date.now()): StoreData {
  if (data.profile.premium) return { ...data, profile: { ...data.profile, balance: Infinity, starsResetAt: null } };
  if (!data.profile.starsResetAt || now >= data.profile.starsResetAt || data.profile.balance > DAILY_STAR_LIMIT || data.profile.balance === Infinity) {
    return { ...data, profile: { ...data.profile, balance: DAILY_STAR_LIMIT, starsResetAt: getNextResetAt(now) } };
  }
  return data;
}

export function deserializeStore(raw: string): StoreData | null {
  try {
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    const profile = { ...createDefaultProfile(), ...(parsed.profile ?? {}) };
    return {
      ...defaultData(),
      ...parsed,
      profile: { ...profile, balance: profile.balance === -1 ? Infinity : profile.balance },
      contacts: (parsed.contacts ?? []).filter((contact) => contact.isCustom).map((contact) => ({ ...contact, unreadCount: contact.unreadCount ?? 0 })),
      messages: parsed.messages ?? [],
      customGifts: parsed.customGifts ?? [],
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
    if (storage) storage[STORAGE_KEY] = serializeStore(data);
  } catch {
    // storage unavailable, keep in-memory
  }
}

export function activateWinterMode(data: StoreData): StoreData {
  if (data.profile.winterMode) return data;
  const nextProfile = { ...data.profile, winterMode: true, winterRewardClaimed: true };
  if (data.profile.winterRewardClaimed) return { ...data, profile: nextProfile };
  const now = Date.now();
  const reward: SentGift = {
    id: `winter-${now}`,
    giftId: 'nft-snowflake',
    recipientId: 'giftgram-system',
    recipientName: 'Gift Gram',
    message: 'Награда за включение зимнего режима',
    sentAt: now,
    isNft: true,
  };
  return { ...data, profile: nextProfile, history: [reward, ...data.history] };
}

export function addSentGift(data: StoreData, gift: Gift, contact: Contact, message: string): StoreData {
  const now = Date.now();
  const entry: SentGift = { id: `g-${now}-${Math.random().toString(36).slice(2, 8)}`, giftId: gift.id, recipientId: contact.id, recipientName: contact.name, message, sentAt: now, isNft: gift.category === 'nft' };
  const chatMessage: ChatMessage = { id: `m-${now}`, contactId: contact.id, text: message || `${gift.name} отправлен`, sentByMe: true, isRead: true, sentAt: now, giftId: gift.id };
  return {
    ...data,
    history: [entry, ...data.history],
    messages: [...data.messages, chatMessage],
    profile: { ...data.profile, balance: data.profile.premium ? Infinity : Math.max(0, data.profile.balance - gift.price), nftGiftsSent: data.profile.nftGiftsSent + (gift.category === 'nft' ? 1 : 0) },
  };
}

export function addChatMessage(data: StoreData, contactId: string, text: string, sentByMe: boolean, giftId?: string): StoreData {
  const now = Date.now();
  const message: ChatMessage = { id: `m-${now}-${Math.random().toString(36).slice(2, 6)}`, contactId, text, sentByMe, isRead: sentByMe, sentAt: now, giftId };
  return {
    ...data,
    messages: [...data.messages, message],
    contacts: data.contacts.map((contact) => contact.id === contactId && !sentByMe ? { ...contact, unreadCount: contact.unreadCount + 1 } : contact),
  };
}

export function markContactRead(data: StoreData, contactId: string): StoreData {
  return {
    ...data,
    contacts: data.contacts.map((contact) => contact.id === contactId ? { ...contact, unreadCount: 0 } : contact),
    messages: data.messages.map((message) => message.contactId === contactId ? { ...message, isRead: true } : message),
  };
}
