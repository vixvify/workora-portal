import type { Space } from "../space";
import type { AvailabilitySlot } from "../space";
import type { SpaceFilters } from "../space";

export interface SpaceRepository {
  findMany(filters: SpaceFilters): Promise<readonly Space[]>;
  findById(id: string): Promise<Space | undefined>;
  findAvailability(
    id: string,
    date: string,
  ): Promise<readonly AvailabilitySlot[]>;
}
