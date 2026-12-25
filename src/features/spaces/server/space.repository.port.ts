import type { AvailabilitySlot, Space, SpaceFilters } from "../space";

export interface SpaceRepository {
  findMany(filters: SpaceFilters): Promise<readonly Space[]>;
  findById(id: string): Promise<Space>;
  findAvailability(
    id: string,
    date: string,
  ): Promise<readonly AvailabilitySlot[]>;
}
