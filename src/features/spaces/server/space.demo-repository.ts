import "server-only";
import { findBranch } from "@/features/branches/branches.mock";
import type { Space } from "../space";
import { findSpace, spaces } from "../spaces.mock";
import type { SpaceRepository } from "./space.repository.port";

function demoSlots(space: Space, date: string) {
  const branch = findBranch(space.branchId);
  if (!branch) return [];

  const day = Number(date.slice(-2));
  const occupiedOffsets = [
    (day + space.capacity) % 5,
    ((day + space.hourlyPrice) % 4) + 5,
  ];

  return Array.from(
    { length: branch.closeHour - branch.openHour },
    (_, offset) => ({
      hour: branch.openHour + offset,
      available: !occupiedOffsets.includes(offset),
    }),
  );
}

export const demoSpaceRepository: SpaceRepository = {
  async findMany(filters) {
    return spaces.filter((space) => {
      if (filters.branch && filters.branch !== space.branchId) return false;
      if (filters.type && filters.type !== space.type) return false;
      if (filters.people !== undefined && filters.people > space.capacity)
        return false;
      if (
        filters.maxPrice !== undefined &&
        filters.maxPrice < space.hourlyPrice
      )
        return false;
      if (!filters.date) return true;

      return demoSlots(space, filters.date).some(
        (slot) =>
          slot.available &&
          (filters.time === undefined || filters.time === slot.hour),
      );
    });
  },
  async findById(id) {
    return findSpace(id);
  },
  async findAvailability(id, date) {
    const space = findSpace(id);
    return space ? demoSlots(space, date) : [];
  },
};
