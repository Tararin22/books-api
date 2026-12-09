import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from '../equipments.data.js';

export class CreateEquipmentDto {
  name: string;
  type: (typeof EQUIPMENT_TYPES)[number];
  status: (typeof EQUIPMENT_STATUSES)[number];
  pricePerDay: number;
  year: number;
}
