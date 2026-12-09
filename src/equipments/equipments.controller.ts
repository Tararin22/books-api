//คอยเช็คคำขอว่าส่งมาถูกไหม แล้ววส่งต่อให้ service ทำงานต่อ
//Controller รับคำขอจาก Client แล้วเรียกใช้ Service
//ดึงข้อมูลจากดาต้า
import {
  BadRequestException, Body, Controller, Delete, Get, HttpCode,
  Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import { parsePage } from '../common/pagination.js';
import { int, oneOf, text, validateBody } from '../common/validate.js';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from './equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { EquipmentsService } from './equipments.service.js';

//ชื่อยาวไม่เกิน 120 ตัว 
// ประเภทและสถานะต้องเป็นค่าที่กำหนด 
// ราคาต่อวัน 0 ถึง 5000 
// และปี 2550 ถึง 2569"
const rules = {
  name: text(120),
  type: oneOf(EQUIPMENT_TYPES),
  status: oneOf(EQUIPMENT_STATUSES),
  pricePerDay: int(0, 5000),
  year: int(2550, 2569),
};

//กำหนดเวอชั่น
@Controller({ path: 'equipments', version: '1' })
//ทำหน้าที่รับคำขอที่เกี่ยวกับอุปกรณ์
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  //ดูรายการอุปกรณ์
  //กรองตามประเภทหรือสถานะ
  //ถ้าไม่บอกหน้า จะให้หน้า 1 หน้าละ 10 รายการ
  //ถ้าส่งค่าแปลก ๆ มาจะตอบ 400
   
  //get ขอดูข้อมูล เป็นเมท็อด
  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (type !== undefined) rules.type(type, 'type');
    if (status !== undefined) rules.status(status, 'status');
    const p = parsePage(page, limit);
    return this.equipmentsService.findAll(type, status, p.page, p.limit);
  }

  // ค้นหาอุปกรณ์จากชื่อ
  // ถ้าไม่ส่งคำค้น หรือส่งว่าง ๆ จะตอบ 400 แบบนี้ GET /v1/equipments/search
  @Get('search')
  search(@Query('q') q?: string) {
    if (typeof q !== 'string' || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q.trim()) };
  }
//ดูอุปกรณ์ชิ้นเดียวตามรหัส
//ParseIntPipe ช่วยแปลงรหัสเป็นตัวเลข ถ้าส่งตัวหนังสือมาจะตอบ 400
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }
//ต้องกรอกครบและถูกกติกา สำเร็จได้ 201
  @Post() //สร้างอุปกรณ์ใหม่
  create(@Body() body: unknown) {
    const dto = validateBody<CreateEquipmentDto>(body, rules);
    return this.equipmentsService.create(dto);
  }

  @Patch(':id') //แก้ไขอุปกรณ์บางส่วน
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    const dto = validateBody<UpdateEquipmentDto>(body, rules, true);
    return this.equipmentsService.update(id, dto);
  }
//ลบตามรหัส สำเร็จได้ 204 แปลว่าเรียบร้อยแต่ไม่มีข้อมูลตอบกลับ
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
} 

//1. เพิ่ม (POST)
//คลิกขวาที่ week02 → New Request
//เลือก POST ใส่ URL
//http://localhost:3000/v1/equipments
//แท็บ Body → เลือก JSON แล้ววาง
//json
//{
//  "name": "กล้อง GoPro Hero 12",
//  "type": "camera",
//  "status": "available",
//  "pricePerDay": 280,
//  "year": 2568
//}

//--------------------------------------------------------------------

//2. แก้ (PATCH)
//สร้างคำขอใหม่ เลือก PATCH
//http://localhost:3000/v1/equipments/11
//Body → JSON
//json
//{ "status": "borrowed" }
//กดส่ง จะได้ 200 สถานะเปลี่ยนเป็น borrowed ช่องอื่นเหมือนเดิม

//--------------------------------------------------------------------


//3. ลบ (DELETE)
//สร้างคำขอใหม่ เลือก DELETE
//http://localhost:3000/v1/equipments/11
//ไม่ต้องใส่ Body กดส่ง จะได้ 204 และหน้าคำตอบว่างเปล่า