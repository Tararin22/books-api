//กำหนดตัวเลือกที่ใช้ได้
//TypeScript จะจำว่าเป็นคำพวกนี้ ไม่ใช่ข้อความอะไรก็ได้
//กล้อง โน้ตบุ๊ก เซนเซอร์ และโปรเจกเตอร์
export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
//ว่าง ถูกยืม ส่งซ่อม
export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;


//สร้างแบบฟอร์มของอุปกรณ์
export type Equipment = {
  id: number;
  name: string;
  type: (typeof EQUIPMENT_TYPES)[number];
  status: (typeof EQUIPMENT_STATUSES)[number];
  pricePerDay: number;
  year: number;
};
//(typeof EQUIPMENT_TYPES)[number] แปลว่า "เลือกค่าใดค่าหนึ่งจากลิสต์นั้น" 
// ผลเท่ากับเขียนว่า'camera' | 'laptop' | 'sensor' | 'projector'


//รายการอุปกรณ์หลายชิ้น
export const equipments: Equipment[] = [
  { id: 1, name: 'กล้อง Canon EOS R50', type: 'camera', status: 'available', pricePerDay: 300, year: 2566 },
  { id: 2, name: 'โน้ตบุ๊ก Lenovo ThinkPad E14', type: 'laptop', status: 'borrowed', pricePerDay: 250, year: 2565 },
  { id: 3, name: 'เซนเซอร์อุณหภูมิ DHT22', type: 'sensor', status: 'available', pricePerDay: 20, year: 2564 },
  { id: 4, name: 'โปรเจกเตอร์ Epson EB-X06', type: 'projector', status: 'available', pricePerDay: 200, year: 2563 },
  { id: 5, name: 'กล้อง Sony ZV-E10', type: 'camera', status: 'repair', pricePerDay: 350, year: 2567 },
  { id: 6, name: 'โน้ตบุ๊ก ASUS Vivobook 15', type: 'laptop', status: 'available', pricePerDay: 220, year: 2567 },
  { id: 7, name: 'เซนเซอร์วัดระยะ Ultrasonic HC-SR04', type: 'sensor', status: 'borrowed', pricePerDay: 15, year: 2562 },
  { id: 8, name: 'โปรเจกเตอร์ BenQ MS560', type: 'projector', status: 'repair', pricePerDay: 180, year: 2565 },
  { id: 9, name: 'โน้ตบุ๊ก Acer Aspire 5', type: 'laptop', status: 'available', pricePerDay: 200, year: 2566 },
  { id: 10, name: 'กล้อง Nikon Z30', type: 'camera', status: 'available', pricePerDay: 320, year: 2568 },
]; 

//การทำงาน
//โค้ดชุดนี้ ยังไม่แสดงผลอะไร เป็นแค่การเตรียมข้อมูลไว้ให้ส่วนอื่นเรียกใช้