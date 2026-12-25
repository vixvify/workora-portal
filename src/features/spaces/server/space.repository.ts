import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import { SpaceAvailabilitySchema, SpaceSchema } from "../space.schema";
import type { SpaceFilters } from "../space";
import type { SpaceRepository } from "./space.repository.port";

export class SpaceRepositoryImpl implements SpaceRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findMany(filters: SpaceFilters) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined) query.set(key, String(value));
    }
    return this.http.read("api/spaces", SpaceSchema.array(), query);
  }

  findById(id: string) {
    return this.http.read(`api/spaces/${encodeURIComponent(id)}`, SpaceSchema);
  }

  findAvailability(id: string, date: string) {
    return this.http.read(
      `api/spaces/${encodeURIComponent(id)}/availability`,
      SpaceAvailabilitySchema,
      new URLSearchParams({ date }),
    );
  }
}
