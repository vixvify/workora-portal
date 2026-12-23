import type { Branch } from "./branch";

export const branches: readonly Branch[] = [
  {
    id: "ari",
    name: "Workora อารีย์",
    district: "อารีย์",
    transit: "BTS อารีย์",
    address: "ย่านอารีย์ แขวงสามเสนใน เขตพญาไท กรุงเทพฯ",
    description:
      "สาขาบรรยากาศสบายในย่านอารีย์ มีโต๊ะส่วนกลางสำหรับทำงานระหว่างวันและห้องประชุมสำหรับนัดคุยกับทีม",
    image: "/images/workora/shared-desk.webp",
    imageAlt: "โต๊ะทำงานส่วนกลางไม้สีอ่อนริมหน้าต่าง",
    openHour: 9,
    closeHour: 19,
    coordinates: [13.7797, 100.5446],
  },
  {
    id: "silom",
    name: "Workora สีลม",
    district: "สีลม",
    transit: "BTS ศาลาแดง · MRT สีลม",
    address: "ย่านสีลม แขวงสีลม เขตบางรัก กรุงเทพฯ",
    description:
      "พื้นที่ทำงานใจกลางย่านธุรกิจ เดินทางสะดวกสำหรับทั้งทีมและผู้มาติดต่อ มีห้องประชุมและห้องส่วนตัวให้เลือก",
    image: "/images/workora/lounge.webp",
    imageAlt: "พื้นที่รับรองพร้อมโซฟาและผนังกระจก",
    openHour: 8,
    closeHour: 20,
    coordinates: [13.7284, 100.5342],
  },
  {
    id: "asok",
    name: "Workora อโศก",
    district: "อโศก",
    transit: "BTS อโศก · MRT สุขุมวิท",
    address: "ย่านอโศก แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพฯ",
    description:
      "พื้นที่ทำงานสำหรับวันที่ต้องเดินทางหลายจุด มีห้องส่วนตัวสำหรับงานที่ต้องการสมาธิและโต๊ะทำงานแบบยืดหยุ่น",
    image: "/images/workora/private-office.webp",
    imageAlt: "ห้องทำงานส่วนตัวในโทนไม้และครีม",
    openHour: 9,
    closeHour: 18,
    coordinates: [13.7372, 100.5604],
  },
];

export function findBranch(id: string): Branch | undefined {
  return branches.find((branch) => branch.id === id);
}
