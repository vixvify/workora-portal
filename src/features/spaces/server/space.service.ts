import "server-only";
import { createServiceRequest } from "@/shared/lib/service-request";
import { handleSpaceError } from "./space.errors";
import { SPACE_MESSAGES } from "../space.constants";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import { addCalendarDays, bangkokToday } from "@/shared/lib/format";
import type { SpaceFilters } from "../space";
import type { SpaceRepository } from "./space.repository.port";

const request = createServiceRequest(handleSpaceError);

export class SpaceService {
  constructor(private readonly repository: SpaceRepository) {}

  getSpaces() {
    return request(SPACE_MESSAGES.loadFailed, () =>
      this.repository.findMany({}),
    );
  }

  searchSpaces(query: SpaceFilters, today: string) {
    return request(SPACE_MESSAGES.loadFailed, async () => {
      const filters =
        (query.time !== undefined || query.durationHours !== undefined) &&
        !query.date
          ? { ...query, date: today }
          : query;
      const spaces =
        filters.date && filters.date < today
          ? []
          : await this.repository.findMany(filters);

      return { filters, spaces };
    });
  }

  getSpaceById(id: string) {
    return request(
      SPACE_MESSAGES.loadFailed,
      () => this.repository.findById(id),
      (error) => isWorkoraHttpError(error, 404),
    );
  }

  getAvailability(id: string, requestedDate?: string, today = bangkokToday()) {
    return request(SPACE_MESSAGES.availabilityFailed, async () => {
      const initialDate = requestedDate ?? today;
      const initialSlots =
        initialDate < today
          ? []
          : await this.repository.findAvailability(id, initialDate);
      const useTomorrow =
        !requestedDate &&
        initialSlots.length > 0 &&
        initialSlots.every((slot) => slot.status === "elapsed");
      const date = useTomorrow ? addCalendarDays(today, 1) : initialDate;
      const slots = useTomorrow
        ? await this.repository.findAvailability(id, date)
        : initialSlots;

      return {
        date,
        slots: slots.toSorted((left, right) => left.hour - right.hour),
      };
    });
  }
}
