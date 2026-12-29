import type { z } from "zod";
import type { SearchSpaceQuerySchema, SpaceTypeSchema } from "./space.schema";

export const spaceTypes = {
  desk: { label: "โต๊ะทำงาน", icon: "desk" },
  meeting: { label: "ห้องประชุม", icon: "meeting" },
  office: { label: "ห้องส่วนตัว", icon: "office" },
} as const;

export type SpaceType = z.infer<typeof SpaceTypeSchema>;
export type SpaceFilters = z.infer<typeof SearchSpaceQuerySchema>;

export interface Space {
  id: string;
  name: string;
  type: SpaceType;
  branchId: string;
  description: string;
  image: string;
  imageAlt: string;
  capacity: number;
  hourlyPrice: number;
  matchingStartHour?: number | null;
  amenities: readonly string[];
}

export interface AvailabilitySlot {
  hour: number;
  available: boolean;
  status?: "available" | "booked" | "elapsed";
}
