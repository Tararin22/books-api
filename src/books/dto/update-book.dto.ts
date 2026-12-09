export class UpdateBookDto {
  title?: string;
  author?: string;
  category?: string;
  price?: number;
  year?: number;
}
//บอกให้รู็้ว่าเป็น optional property โดยใช้เครื่องหมาย ? หลังชื่อ property
//ในกรณีที่ต้องการให้ property เป็น optional property สามารถใช้เครื่องหมาย ? 
// หลังชื่อ property ได้ เช่น title?: string; ซึ่งหมายความว่า title เป็น optional property และสามารถไม่กำหนดค่าได้
//