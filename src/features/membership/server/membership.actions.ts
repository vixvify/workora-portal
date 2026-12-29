"use server";
import { MEMBERSHIP_MESSAGES } from "../membership.constants";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { membershipService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { appErrorMessage, isAppError } from "@/shared/errors/app.error";
import { AppRoutes } from "@/shared/routes/routes";
import { EnrollmentSchema } from "../membership.schema";

export async function enrollAction(input: unknown) {
  const token = await readAuthToken();
  if (!token) redirect(AppRoutes.loginFor(AppRoutes.membership));
  const parsed = EnrollmentSchema.safeParse(input);
  if (!parsed.success) return { message: MEMBERSHIP_MESSAGES.invalid };
  try {
    await membershipService.enroll(token, parsed.data);
  } catch (error) {
    if (isAppError(error, 401))
      redirect(AppRoutes.loginFor(AppRoutes.membership));
    revalidatePath(AppRoutes.membership);
    return {
      message: appErrorMessage(error, MEMBERSHIP_MESSAGES.enrollFailed),
    };
  }
  revalidatePath(AppRoutes.membership);
  return { message: null };
}
