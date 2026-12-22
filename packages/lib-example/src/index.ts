/** ตัวอย่างฟังก์ชันใน library ที่ไม่ผูกกับ framework (ลบ/เปลี่ยนชื่อได้) */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
