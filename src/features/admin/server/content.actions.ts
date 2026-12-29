"use server";
import { ADMIN_MESSAGES } from "../admin.constants";

import { revalidatePath } from "next/cache";
import { adminService } from "@/container";
import { appErrorMessage } from "@/shared/errors/app.error";
import { AppRoutes } from "@/shared/routes/routes";
import { AdminRoutes } from "../admin.routes";
import { PortalContentSchema } from "../content.schema";
import { requireAdmin } from "./admin-session";

export async function publishContent(input: unknown) {
  const { token } = await requireAdmin();
  const result = PortalContentSchema.safeParse(input);
  if (!result.success) return { message: ADMIN_MESSAGES.invalidContent };
  try {
    const content = await adminService.publish(token, result.data);
    for (const path of [
      AdminRoutes.content,
      AppRoutes.home,
      AppRoutes.contact,
      AppRoutes.faq,
      AppRoutes.membership,
      AppRoutes.promotions,
    ])
      revalidatePath(path);
    return { content };
  } catch (error) {
    return { message: appErrorMessage(error, ADMIN_MESSAGES.publishFailed) };
  }
}
