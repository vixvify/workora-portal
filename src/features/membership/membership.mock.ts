import type { MembershipPlan } from "./membership.schema";

export const membershipPlans: readonly MembershipPlan[] = [
  {
    id: "flex",
    name: "Flex",
    description: "สำหรับคนที่เข้าพื้นที่เป็นครั้งคราว",
    monthlyPrice: 1900,
    deskDays: 5,
    meetingHours: 0,
    allBranches: false,
  },
  {
    id: "resident",
    name: "Resident",
    description: "สำหรับคนที่ต้องการพื้นที่ทำงานประจำ",
    monthlyPrice: 3900,
    deskDays: null,
    meetingHours: 2,
    allBranches: true,
  },
  {
    id: "team",
    name: "Team",
    description: "สำหรับทีมที่ทำงานและประชุมร่วมกัน",
    monthlyPrice: 7900,
    deskDays: null,
    meetingHours: 8,
    allBranches: true,
  },
];
