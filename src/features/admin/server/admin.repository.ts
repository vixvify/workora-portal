import "server-only";

import type { WorkoraHttp } from "@/shared/lib/workora-http";
import type { BranchInput, SpaceInput } from "../admin";
import { AdminRoutes } from "../admin.routes";
import { AdminBookingPageSchema, AdminBranchSchema, AdminSpaceSchema } from "../admin.schema";
import type { AdminRepository } from "./admin.repository.port";

export class AdminRepositoryImpl implements AdminRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findBranches(token: string) {
    return this.http.read(AdminRoutes.api.branches, AdminBranchSchema.array(), undefined, token);
  }

  findBranch(token: string, id: string) {
    return this.http.read(AdminRoutes.api.branch(id), AdminBranchSchema, undefined, token);
  }

  findSpaces(token: string, branch?: string) {
    const query = branch ? new URLSearchParams({ branch }) : undefined;
    return this.http.read(AdminRoutes.api.spaces, AdminSpaceSchema.array(), query, token);
  }

  findSpace(token: string, id: string) {
    return this.http.read(AdminRoutes.api.space(id), AdminSpaceSchema, undefined, token);
  }

  findBookings(token: string, page: number, branch?: string, date?: string) {
    const query = new URLSearchParams({ page: String(page), ...(branch ? { branch } : {}), ...(date ? { date } : {}) });
    return this.http.read(AdminRoutes.api.bookings, AdminBookingPageSchema, query, token);
  }

  saveBranch(token: string, id: string | undefined, input: BranchInput, image?: File) {
    return this.http.sendForm(id ? AdminRoutes.api.branch(id) : AdminRoutes.api.branches, id ? "PUT" : "POST",
      recordForm(input, image), AdminBranchSchema, token);
  }

  saveSpace(token: string, id: string | undefined, input: SpaceInput, image?: File) {
    return this.http.sendForm(id ? AdminRoutes.api.space(id) : AdminRoutes.api.spaces, id ? "PUT" : "POST",
      recordForm(input, image), AdminSpaceSchema, token);
  }
}

function recordForm(input: BranchInput | SpaceInput, image?: File) {
  const data = new FormData();
  data.set("data", JSON.stringify(input));
  if (image) data.set("image", image);
  return data;
}
