import { ROOMS } from '../bookings.data.js';

export class CreateBookingDto {
  room: (typeof ROOMS)[number];
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}