import "server-only";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import { addCalendarDays, bangkokToday } from "@/shared/lib/format";
import type { SpaceFilters } from "../space";
import type { SpaceRepository } from "./space.repository.port";

export class SpaceService {
  constructor(private readonly repository: SpaceRepository) {}

  getSpaces() {
    return this.repository.findMany({});
  }

  async searchSpaces(query: SpaceFilters, today: string) {
    const filters = query.time !== undefined && !query.date
      ? { ...query, date: today }
      : query;
    const spaces = filters.date && filters.date < today
      ? []
      : await this.repository.findMany(filters);

    return { filters, spaces };
  }

  async getSpaceById(id: string) {
    try {
      return await this.repository.findById(id);
    } catch (error) {
      if (isWorkoraHttpError(error, 404)) return undefined;
      throw error;
    }
  }

  async getAvailability(id: string, requestedDate?: string, today = bangkokToday()) {
    const initialDate = requestedDate ?? today;
    const initialSlots = initialDate < today ? [] : await this.repository.findAvailability(id, initialDate);
    const useTomorrow = !requestedDate && initialSlots.length > 0
      && initialSlots.every((slot) => slot.status === "elapsed");
    const date = useTomorrow ? addCalendarDays(today, 1) : initialDate;
    const slots = useTomorrow ? await this.repository.findAvailability(id, date) : initialSlots;

    return { date, slots: slots.toSorted((left, right) => left.hour - right.hour) };
  }
}
