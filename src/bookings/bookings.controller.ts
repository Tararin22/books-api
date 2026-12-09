import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePage } from '../common/pagination.js';
import { date, int, oneOf, text, validateBody } from '../common/validate.js';
import { ROOMS } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
import { BookingsService } from './bookings.service.js';

const rules = {
  room: oneOf(ROOMS),
  bookedBy: text(80),
  date: date,
  startHour: int(8, 18),
  hours: int(1, 4),
};

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') day?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (room !== undefined) rules.room(room, 'room');
    if (day !== undefined) rules.date(day, 'date');
    const p = parsePage(page, limit);
    return this.bookingsService.findAll(room, day, p.page, p.limit);
  }

  // เส้นทางคงที่ต้องอยู่เหนือ :id
  @Get('search')
  search(@Query('q') q?: string) {
    if (typeof q !== 'string' || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q.trim()) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    const dto = validateBody<CreateBookingDto>(body, rules);
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    const dto = validateBody<UpdateBookingDto>(body, rules, true);
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}