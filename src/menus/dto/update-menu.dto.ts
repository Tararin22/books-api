import { MENU_CATEGORIES } from '../menus.data.js';

export class UpdateMenuDto {
  name?: string;
  shop?: string;
  category?: (typeof MENU_CATEGORIES)[number];
  price?: number;
  spicyLevel?: number;
}