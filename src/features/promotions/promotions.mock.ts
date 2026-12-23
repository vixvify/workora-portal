import type { Promotion } from "./promotion.schema";

export const promotions: readonly Promotion[] = [
  {
    id: "first-desk",
    title: "ลองใช้โต๊ะทำงานครั้งแรก",
    offer: "ลด 20%",
    description: "สำหรับการใช้โต๊ะทำงานครั้งแรกที่ Workora",
    terms: [
      "ใช้ได้กับโต๊ะทำงานทุกสาขา",
      "1 สิทธิ์ต่อคน",
      "ใช้ร่วมกับส่วนลดอื่นไม่ได้",
    ],
  },
  {
    id: "meeting-block",
    title: "ประชุมครึ่งวันกับทีม",
    offer: "ลด 15%",
    description: "เมื่อจองห้องประชุมต่อเนื่องตั้งแต่ 4 ชั่วโมง",
    terms: [
      "ใช้กับการจองห้องประชุมในวันธรรมดา",
      "ขึ้นอยู่กับช่วงเวลาว่างของแต่ละสาขา",
    ],
  },
];
