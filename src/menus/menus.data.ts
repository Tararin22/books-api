export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: (typeof MENU_CATEGORIES)[number];
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับ', shop: 'ร้านป้าแดง', category: 'rice', price: 45, spicyLevel: 3 },
  { id: 2, name: 'ข้าวมันไก่', shop: 'ร้านเฮียชัย', category: 'rice', price: 40, spicyLevel: 1 },
  { id: 3, name: 'ก๋วยเตี๋ยวต้มยำ', shop: 'ร้านลุงหนวด', category: 'noodle', price: 45, spicyLevel: 4 },
  { id: 4, name: 'บะหมี่หมูแดง', shop: 'ร้านลุงหนวด', category: 'noodle', price: 40, spicyLevel: 0 },
  { id: 5, name: 'ชาเย็น', shop: 'Coffee Corner', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 6, name: 'อเมริกาโน่เย็น', shop: 'Coffee Corner', category: 'drink', price: 40, spicyLevel: 0 },
  { id: 7, name: 'บัวลอยไข่หวาน', shop: 'ร้านหวานใจ', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 8, name: 'ข้าวผัดพริกแกง', shop: 'ร้านป้าแดง', category: 'rice', price: 50, spicyLevel: 5 },
  { id: 9, name: 'ผัดไทยกุ้งสด', shop: 'ร้านครัวไทย', category: 'noodle', price: 60, spicyLevel: 2 },
  { id: 10, name: 'ไอศกรีมกะทิ', shop: 'ร้านหวานใจ', category: 'dessert', price: 25, spicyLevel: 0 },
];