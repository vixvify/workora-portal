import "server-only";
import { createFeatureErrorHandler } from "@/shared/errors/workora.error";
import { MEMBERSHIP_MESSAGES } from "../membership.constants";

export const handleMembershipError = createFeatureErrorHandler({
  MEMBERSHIP_ACTIVE: MEMBERSHIP_MESSAGES.active,
  PLAN_CHANGED: MEMBERSHIP_MESSAGES.changed,
  MEMBERSHIP_BRANCH: MEMBERSHIP_MESSAGES.branchUnavailable,
  VALIDATION_ERROR: MEMBERSHIP_MESSAGES.invalid,
  CONTENT_UNAVAILABLE: MEMBERSHIP_MESSAGES.plansFailed,
});
