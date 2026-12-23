import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import { PromotionSchema } from "../promotion.schema";
import type { PromotionRepository } from "./promotion.repository.port";

export class PromotionRepositoryImpl implements PromotionRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findMany() {
    return this.http.read("api/promotions", PromotionSchema.array());
  }
}
