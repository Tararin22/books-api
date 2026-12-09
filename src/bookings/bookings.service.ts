import { Injectable, NotFoundException } from '@nestjs/common';
import { paginate } from '../common/pagination.js';
import { Booking, bookings } from './bookings.data.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = bookings.map((item) => ({ ...item }));
  private nextId = 11;

  findAll(room: string | undefined, day: string | undefined, page: number, limit: number) {
    const filtered = this.items.filter(
      (item) => (!room || item.room === room) && (!day || item.date === day),
    );
    return paginate(filtered, page, limit);
  }

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((item) => item.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const item = this.items.find((i) => i.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<Booking, 'id'>): Booking {
    const item: Booking = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<Booking, 'id'>>): Booking {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}