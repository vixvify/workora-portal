import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import { FaqSchema } from "../faq.schema";
import type { FaqRepository } from "./faq.repository.port";

export class FaqRepositoryImpl implements FaqRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findMany() {
    return this.http.read("api/faq", FaqSchema.array());
  }
}
