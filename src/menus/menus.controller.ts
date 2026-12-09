import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePage } from '../common/pagination.js';
import { int, oneOf, text, validateBody } from '../common/validate.js';
import { MENU_CATEGORIES } from './menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { MenusService } from './menus.service.js';

const rules = {
  name: text(120),
  shop: text(60),
  category: oneOf(MENU_CATEGORIES),
  price: int(10, 500),
  spicyLevel: int(0, 5),
};

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (maxPrice !== undefined && !/^\d+$/.test(maxPrice)) {
      throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    const max = maxPrice === undefined ? undefined : Number(maxPrice);
    const p = parsePage(page, limit);
    return this.menusService.findAll(shop, max, p.page, p.limit);
  }

  // เส้นทางคงที่ต้องอยู่เหนือ :id
  @Get('search')
  search(@Query('q') q?: string) {
    if (typeof q !== 'string' || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.menusService.search(q.trim()) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    const dto = validateBody<CreateMenuDto>(body, rules);
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    const dto = validateBody<UpdateMenuDto>(body, rules, true);
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}