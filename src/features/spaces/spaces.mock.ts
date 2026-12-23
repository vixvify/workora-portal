import type { Space } from "./space";

export const spaces: readonly Space[] = [
  {
    id: "ari-flex-desk",
    name: "Flex Desk",
    type: "desk",
    branchId: "ari",
    description:
      "เลือกนั่งที่โต๊ะส่วนกลางได้ตามสะดวก มีแสงธรรมชาติ ปลั๊กไฟ และพื้นที่พักระหว่างวัน",
    image: "/images/workora/shared-desk.webp",
    imageAlt: "โต๊ะทำงานส่วนกลางไม้ยาวในสตูดิโอที่มีแสงธรรมชาติ",
    capacity: 1,
    hourlyPrice: 120,
    amenities: ["Wi-Fi", "ปลั๊กไฟที่โต๊ะ", "น้ำดื่ม", "พื้นที่ส่วนกลาง"],
  },
  {
    id: "silom-meeting-studio",
    name: "Meeting Studio",
    type: "meeting",
    branchId: "silom",
    description:
      "ห้องประชุมสำหรับทีมที่ต้องการนำเสนอหรือประชุมออนไลน์ พร้อมจอและกระดานสำหรับระดมความคิด",
    image: "/images/workora/meeting-room.webp",
    imageAlt: "ห้องประชุมติดกระจกพร้อมโต๊ะยาวและเก้าอี้หลายตัว",
    capacity: 8,
    hourlyPrice: 650,
    amenities: ["Wi-Fi", "จอนำเสนอ", "กระดานไวท์บอร์ด", "อุปกรณ์ประชุมออนไลน์"],
  },
  {
    id: "asok-private-suite",
    name: "Private Suite",
    type: "office",
    branchId: "asok",
    description:
      "ห้องทำงานส่วนตัวสำหรับทีมขนาดเล็ก มีโต๊ะประจำและพื้นที่สำหรับคุยงานโดยเฉพาะ",
    image: "/images/workora/private-office.webp",
    imageAlt: "ห้องทำงานส่วนตัวพร้อมโต๊ะและเก้าอี้สี่ที่นั่ง",
    capacity: 4,
    hourlyPrice: 480,
    amenities: ["Wi-Fi", "โต๊ะทำงาน 4 ที่นั่ง", "ปลั๊กไฟ", "เครื่องปรับอากาศ"],
  },
  {
    id: "ari-workshop-room",
    name: "Workshop Room",
    type: "meeting",
    branchId: "ari",
    description:
      "ห้องประชุมสำหรับเวิร์กชอปและการวางแผน มีพื้นที่สำหรับจัดกิจกรรมกลุ่มขนาดเล็ก",
    image: "/images/workora/meeting-room.webp",
    imageAlt: "โต๊ะประชุมพร้อมเก้าอี้โดยรอบ",
    capacity: 6,
    hourlyPrice: 520,
    amenities: ["Wi-Fi", "จอนำเสนอ", "กระดานไวท์บอร์ด"],
  },
  {
    id: "silom-team-office",
    name: "Team Office",
    type: "office",
    branchId: "silom",
    description: "ห้องส่วนตัวสำหรับทำงานร่วมกันและประชุมสั้น ๆ ภายในทีม",
    image: "/images/workora/private-office.webp",
    imageAlt: "โต๊ะทำงานกลุ่มในห้องส่วนตัว",
    capacity: 4,
    hourlyPrice: 550,
    amenities: ["Wi-Fi", "โต๊ะทำงาน 4 ที่นั่ง", "เครื่องปรับอากาศ"],
  },
  {
    id: "asok-window-desk",
    name: "Window Desk",
    type: "desk",
    branchId: "asok",
    description:
      "โต๊ะทำงานในพื้นที่ส่วนกลางใกล้หน้าต่าง เหมาะกับการนั่งทำงานช่วงสั้น ๆ ระหว่างเดินทาง",
    image: "/images/workora/shared-desk.webp",
    imageAlt: "โต๊ะส่วนกลางใกล้หน้าต่าง",
    capacity: 1,
    hourlyPrice: 150,
    amenities: ["Wi-Fi", "ปลั๊กไฟที่โต๊ะ", "น้ำดื่ม"],
  },
];

export function findSpace(id: string): Space | undefined {
  return spaces.find((space) => space.id === id);
}
