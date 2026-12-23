import "server-only";
import { bangkokToday } from "@/shared/lib/format";
import type { SearchParams } from "@/shared/types/search-params";
import {
  SearchSpaceQuerySchema,
  SpaceDateSchema,
  SpaceIdSchema,
} from "../space.schema";
import type { SpaceRepository } from "./space.repository.port";

export class SpaceService {
  constructor(private readonly repository: SpaceRepository) {}

  getSpaces() {
    return this.repository.findMany({});
  }

  async searchSpaces(params: SearchParams, today: string) {
    const filters = SearchSpaceQuerySchema.parse(params);
    if (filters.time !== undefined && !filters.date) filters.date = today;

    const spaces =
      filters.date && filters.date < today
        ? []
        : await this.repository.findMany(filters);
    return { filters, spaces };
  }

  async getSpaceById(id: string) {
    const result = SpaceIdSchema.safeParse(id);
    if (!result.success) return undefined;
    return this.repository.findById(result.data);
  }

  async getAvailability(
    id: string,
    requestedDate?: string,
    today = bangkokToday(),
  ) {
    const date = SpaceDateSchema.safeParse(requestedDate).data ?? today;
    const slots =
      date < today ? [] : await this.repository.findAvailability(id, date);
    return {
      date,
      slots: slots.toSorted((left, right) => left.hour - right.hour),
    };
  }
}
