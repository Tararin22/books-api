import { BadRequestException } from '@nestjs/common';

// ตัวตรวจค่าที่ใช้ร่วมกันทุกทรัพยากร ผิดเงื่อนไขจะตอบ 400
export type Rule = (value: unknown, field: string) => void;

function fail(message: string): never {
  throw new BadRequestException(message);
}

export const text = (max: number): Rule => (value, field) => {
  if (typeof value !== 'string' || value.trim() === '' || value.length > max) {
    fail(`${field} ต้องเป็นข้อความยาว 1 ถึง ${max} อักขระ`);
  }
};

export const int = (min: number, max: number): Rule => (value, field) => {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) {
    fail(`${field} ต้องเป็นจำนวนเต็มตั้งแต่ ${min} ถึง ${max}`);
  }
};

export const oneOf = (list: readonly string[]): Rule => (value, field) => {
  if (typeof value !== 'string' || !list.includes(value)) {
    fail(`${field} ต้องเป็นค่าใดค่าหนึ่งใน ${list.join(', ')}`);
  }
};

export const date: Rule = (value, field) => {
  const ok =
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value)) &&
    new Date(value).toISOString().startsWith(value); // กันวันที่ไม่มีจริง เช่น 02-30
  if (!ok) fail(`${field} ต้องเป็นวันที่รูปแบบ YYYY-MM-DD`);
};

// partial = false ใช้กับ POST (ต้องครบ), true ใช้กับ PATCH (ส่งบางส่วนได้)
export function validateBody<T>(body: unknown, rules: Record<string, Rule>, partial = false): T {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    fail('Body ต้องเป็น JSON object');
  }
  const input = body as Record<string, unknown>;
  for (const key of Object.keys(input)) {
    if (!Object.hasOwn(rules, key)) fail(`ไม่อนุญาตให้ส่งเขตข้อมูล ${key}`);
  }
  if (partial && Object.keys(input).length === 0) fail('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูล');
  for (const [field, rule] of Object.entries(rules)) {
    if (partial && !Object.hasOwn(input, field)) continue;
    rule(input[field], field);
  }
  return input as T;
}