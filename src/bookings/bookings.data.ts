export const ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;

export type Booking = {
  id: number;
  room: (typeof ROOMS)[number];
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-14', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'วิภา แสงทอง', date: '2026-12-14', startHour: 10, hours: 1 },
  { id: 3, room: 'R401', bookedBy: 'Anan Srisuk', date: '2026-12-14', startHour: 13, hours: 3 },
  { id: 4, room: 'R402', bookedBy: 'กมลชนก พรมวงศ์', date: '2026-12-15', startHour: 8, hours: 4 },
  { id: 5, room: 'R301', bookedBy: 'ณัฐพล คำมา', date: '2026-12-15', startHour: 13, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'Suda Kaewmanee', date: '2026-12-16', startHour: 9, hours: 3 },
  { id: 7, room: 'R401', bookedBy: 'สมหญิง รักเรียน', date: '2026-12-16', startHour: 15, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'ปิยะ วงศ์ใหญ่', date: '2026-12-17', startHour: 11, hours: 1 },
  { id: 9, room: 'R301', bookedBy: 'Anan Srisuk', date: '2026-12-17', startHour: 16, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'สมชาย ใจดี', date: '2026-12-18', startHour: 18, hours: 1 },
];