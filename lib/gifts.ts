export type GiftCategory = 'regular' | 'nft';

export interface Gift {
  id: string;
  name: string;
  emoji: string;
  category: GiftCategory;
  price: number;
  model: string;
  backdrop: string;
  colors: [string, string];
  rarity: number;
  premiumOnly?: boolean;
  image?: number;
}

export const PLUSH_PEPE_IMAGE = require('../assets/images/IMG_20261206_092835_451.jpg');

const REGULAR_GIFTS: Gift[] = [
  { id: 'heart', name: 'Сердце', emoji: '❤️', category: 'regular', price: 25, model: 'Classic Heart', backdrop: 'Crimson', colors: ['#FF5C7A', '#B0304F'], rarity: 30 },
  { id: 'teddy', name: 'Мишка', emoji: '🧸', category: 'regular', price: 50, model: 'Cuddle Bear', backdrop: 'Honey', colors: ['#E8A866', '#8A5A28'], rarity: 25 },
  { id: 'rocket', name: 'Ракета', emoji: '🚀', category: 'regular', price: 100, model: 'Starship', backdrop: 'Deep Space', colors: ['#6C7BFF', '#2A2F6E'], rarity: 20 },
  { id: 'cake', name: 'Торт', emoji: '🎂', category: 'regular', price: 75, model: 'Birthday Cake', backdrop: 'Cream', colors: ['#FFD7A8', '#C68A4A'], rarity: 25 },
  { id: 'rose', name: 'Роза', emoji: '🌹', category: 'regular', price: 40, model: 'Eternal Rose', backdrop: 'Velvet', colors: ['#D6336C', '#6E1533'], rarity: 25 },
  { id: 'diamond', name: 'Бриллиант', emoji: '💎', category: 'regular', price: 150, model: 'Pure Gem', backdrop: 'Ice', colors: ['#7CE0FF', '#2A7FA8'], rarity: 15 },
  { id: 'star', name: 'Звезда', emoji: '⭐', category: 'regular', price: 60, model: 'Shining Star', backdrop: 'Midnight', colors: ['#FFE066', '#B08A1E'], rarity: 20 },
  { id: 'bouquet', name: 'Букет', emoji: '💐', category: 'regular', price: 90, model: 'Spring Bouquet', backdrop: 'Meadow', colors: ['#8CE99A', '#2F9E44'], rarity: 20 },
  { id: 'crown', name: 'Корона', emoji: '👑', category: 'regular', price: 200, model: 'Royal Crown', backdrop: 'Gold', colors: ['#FFD43B', '#B0800A'], rarity: 10 },
  { id: 'party', name: 'Праздник', emoji: '🎉', category: 'regular', price: 35, model: 'Party Popper', backdrop: 'Confetti', colors: ['#FF9F6E', '#D4552A'], rarity: 30 },
  { id: 'unicorn', name: 'Единорог', emoji: '🦄', category: 'regular', price: 250, model: 'Magic Unicorn', backdrop: 'Dream', colors: ['#F0A6FF', '#8A3EB8'], rarity: 8 },
  { id: 'trophy', name: 'Кубок', emoji: '🏆', category: 'regular', price: 180, model: 'Champion Trophy', backdrop: 'Victory', colors: ['#FFC078', '#9A6210'], rarity: 12 },
  { id: 'coffee', name: 'Кофе', emoji: '☕', category: 'regular', price: 30, model: 'Morning Coffee', backdrop: 'Roast', colors: ['#D7A86E', '#6F3C22'], rarity: 30 },
  { id: 'music', name: 'Музыка', emoji: '🎵', category: 'regular', price: 45, model: 'Music Note', backdrop: 'Electric', colors: ['#74C0FC', '#364FC7'], rarity: 26 },
  { id: 'camera', name: 'Камера', emoji: '📷', category: 'regular', price: 120, model: 'Memory Camera', backdrop: 'Film', colors: ['#ADB5BD', '#343A40'], rarity: 18 },
  { id: 'clover', name: 'Клевер', emoji: '🍀', category: 'regular', price: 55, model: 'Lucky Clover', backdrop: 'Garden', colors: ['#69DB7C', '#087F5B'], rarity: 24 },
  { id: 'balloon', name: 'Шар', emoji: '🎈', category: 'regular', price: 35, model: 'Sky Balloon', backdrop: 'Skyline', colors: ['#FF8787', '#C92A2A'], rarity: 28 },
  { id: 'book', name: 'Книга', emoji: '📖', category: 'regular', price: 80, model: 'Open Story', backdrop: 'Paper', colors: ['#FFE8CC', '#A65D2E'], rarity: 20 },
  { id: 'sun', name: 'Солнце', emoji: '☀️', category: 'regular', price: 110, model: 'Pocket Sun', backdrop: 'Solar', colors: ['#FFE066', '#E67700'], rarity: 16 },
  { id: 'sneaker', name: 'Кроссовок', emoji: '👟', category: 'regular', price: 140, model: 'Fresh Step', backdrop: 'Sport', colors: ['#F8F9FA', '#495057'], rarity: 14 },
];

const NFT_GIFTS: Gift[] = [
  { id: 'nft-plasma', name: 'Plasma Bullet', emoji: '💫', category: 'nft', price: 500, model: 'Plasma Bullet #1024', backdrop: 'Nebula', colors: ['#4DD8FF', '#1A4FA8'], rarity: 3 },
  { id: 'nft-chebur', name: 'Чебурашка', emoji: '🐿️', category: 'nft', price: 750, model: 'Cheburashka #0042', backdrop: 'Orange', colors: ['#FFA94D', '#B06010'], rarity: 2 },
  { id: 'nft-signus', name: 'Signus Cap', emoji: '🧢', category: 'nft', price: 600, model: 'Signus Cap #0777', backdrop: 'Cosmos', colors: ['#9775FA', '#4A2E8A'], rarity: 4 },
  { id: 'nft-durov', name: 'Дуров', emoji: '🕶️', category: 'nft', price: 1000, model: 'Durov’s Cap #0001', backdrop: 'Legend', colors: ['#63E6BE', '#0A6E4E'], rarity: 1 },
  { id: 'nft-heart', name: 'Valentine Box', emoji: '💝', category: 'nft', price: 650, model: 'Valentine Box #2048', backdrop: 'Love', colors: ['#FF6B9D', '#8A1A46'], rarity: 3 },
  { id: 'nft-gift', name: 'Eternal Rose NFT', emoji: '🕯️', category: 'nft', price: 850, model: 'Eternal Candle #0512', backdrop: 'Flame', colors: ['#FFD43B', '#8A4A0A'], rarity: 2 },
  { id: 'nft-rocket', name: 'Cosmic Rocket', emoji: '🛸', category: 'nft', price: 950, model: 'Cosmic Rocket #0069', backdrop: 'Galaxy', colors: ['#74C0FC', '#1E4E8C'], rarity: 2 },
  { id: 'nft-crown', name: 'Nail Bracelet', emoji: '⌚', category: 'nft', price: 700, model: 'Nail Bracelet #0333', backdrop: 'Chrome', colors: ['#DEE2E6', '#6A7480'], rarity: 3 },
  { id: 'nft-orbit', name: 'Orbit Gem', emoji: '🔮', category: 'nft', price: 900, model: 'Orbit Gem #0815', backdrop: 'Aurora', colors: ['#99E9F2', '#0B7285'], rarity: 2 },
  { id: 'nft-saturn', name: 'Saturn Ring', emoji: '🪐', category: 'nft', price: 1100, model: 'Saturn Ring #0017', backdrop: 'Rings', colors: ['#FFEC99', '#9C6B30'], rarity: 1 },
  { id: 'nft-fox', name: 'Pixel Fox', emoji: '🦊', category: 'nft', price: 800, model: 'Pixel Fox #3011', backdrop: 'Ember', colors: ['#FF922B', '#9C2A10'], rarity: 3 },
  { id: 'nft-wave', name: 'Ocean Wave', emoji: '🌊', category: 'nft', price: 1050, model: 'Ocean Wave #0450', backdrop: 'Tide', colors: ['#4DABF7', '#1864AB'], rarity: 2 },
  { id: 'nft-fire', name: 'Fire Token', emoji: '🔥', category: 'nft', price: 1250, model: 'Fire Token #9999', backdrop: 'Inferno', colors: ['#FF922B', '#C92A2A'], rarity: 1 },
  { id: 'nft-sakura', name: 'Sakura Core', emoji: '🌸', category: 'nft', price: 880, model: 'Sakura Core #0222', backdrop: 'Bloom', colors: ['#FAA2C1', '#862E5C'], rarity: 3 },
  { id: 'nft-snowflake', name: 'Снежинка', emoji: '❄️', category: 'nft', price: 700, model: 'Winter Snowflake #2026', backdrop: 'Frost', colors: ['#D8F7FF', '#4B9FC9'], rarity: 2 },
  { id: 'nft-plush-pepe', name: 'Plush Pepe', emoji: '', category: 'nft', price: 1500, model: 'Collectible #2658', backdrop: 'Rare', colors: ['#4CDAFF', '#162B66'], rarity: 0.1, premiumOnly: true, image: PLUSH_PEPE_IMAGE },
];

export const ALL_GIFTS: Gift[] = [...REGULAR_GIFTS, ...NFT_GIFTS];

export function getGiftById(id: string): Gift | undefined {
  return ALL_GIFTS.find((g) => g.id === id);
}

export function dropRandomGift(): Gift {
  const pool: Gift[] = [];
  for (const gift of ALL_GIFTS) {
    const weight = gift.category === 'nft' ? gift.rarity * 2 : gift.rarity;
    for (let i = 0; i < weight; i++) pool.push(gift);
  }
  return pool[Math.floor(Math.random() * pool.length)];
}
