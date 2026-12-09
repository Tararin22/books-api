import { ROOMS } from '../bookings.data.js';

export class UpdateBookingDto {
  room?: (typeof ROOMS)[number];
  bookedBy?: string;
  date?: string;
  startHour?: number;
  hours?: number;
}