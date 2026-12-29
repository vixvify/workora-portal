"use server";
import { ADMIN_MESSAGES } from "../admin.constants";

import { revalidatePath } from "next/cache";
import { adminService } from "@/container";
import { appErrorMessage } from "@/shared/errors/app.error";
import { AppRoutes } from "@/shared/routes/routes";
import { PublicIdSchema } from "@/shared/lib/validation";
import type { AdminFormResult } from "../admin";
import { AdminRoutes } from "../admin.routes";
import { AdminCatalogSchema } from "../admin.schema";
import { requireAdmin } from "./admin-session";

export async function saveAdminRecord(
  id: string | undefined,
  input: unknown,
): Promise<AdminFormResult> {
  const { token } = await requireAdmin();
  if (id !== undefined && !PublicIdSchema.safeParse(id).success)
    return { message: ADMIN_MESSAGES.notFound };

  const result = AdminCatalogSchema.safeParse(input);
  if (!result.success) return { message: ADMIN_MESSAGES.invalid };
  try {
    if (result.data.kind === "branches") {
      const { kind, image, ...data } = result.data;
      const branch = await adminService.saveBranch(token, id, data, image);
      revalidatePath(AppRoutes.branch(branch.id));
      revalidatePath(AdminRoutes[kind]);
      revalidatePath(AdminRoutes.spaces);
    } else {
      const { kind, image, ...data } = result.data;
      const space = await adminService.saveSpace(token, id, data, image);
      revalidatePath(AppRoutes.space(space.id));
      revalidatePath(AdminRoutes[kind]);
    }
  } catch (error) {
    return {
      message: appErrorMessage(error, ADMIN_MESSAGES.saveFailed),
    };
  }

  for (const path of [AppRoutes.home, AppRoutes.branches, AppRoutes.spaces]) {
    revalidatePath(path);
  }
  return { saved: true };
}
