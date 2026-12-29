import "server-only";
import { createFeatureErrorHandler } from "@/shared/errors/workora.error";
import { BRANCH_MESSAGES } from "../branch.constants";

export const handleBranchError = createFeatureErrorHandler({
  BRANCH_NOT_FOUND: BRANCH_MESSAGES.notFound,
});
