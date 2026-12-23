import "server-only";
import { authConfig } from "@/features/auth/server/auth.config";
import { AuthRepositoryImpl } from "@/features/auth/server/auth.repository";
import { AuthService } from "@/features/auth/server/auth.service";
import { demoBranchRepository } from "@/features/branches/server/branch.demo-repository";
import { BranchRepositoryImpl } from "@/features/branches/server/branch.repository";
import { BranchService } from "@/features/branches/server/branch.service";
import { demoContact } from "@/features/contact/contact.mock";
import { ContactRepositoryImpl } from "@/features/contact/server/contact.repository";
import { ContactService } from "@/features/contact/server/contact.service";
import { questions } from "@/features/faq/faq.mock";
import { FaqRepositoryImpl } from "@/features/faq/server/faq.repository";
import { FaqService } from "@/features/faq/server/faq.service";
import { membershipPlans } from "@/features/membership/membership.mock";
import { MembershipRepositoryImpl } from "@/features/membership/server/membership.repository";
import { MembershipService } from "@/features/membership/server/membership.service";
import { promotions } from "@/features/promotions/promotions.mock";
import { PromotionRepositoryImpl } from "@/features/promotions/server/promotion.repository";
import { PromotionService } from "@/features/promotions/server/promotion.service";
import { demoSpaceRepository } from "@/features/spaces/server/space.demo-repository";
import { SpaceRepositoryImpl } from "@/features/spaces/server/space.repository";
import { SpaceService } from "@/features/spaces/server/space.service";
import { runtimeConfig } from "@/shared/config/runtime";
import { WorkoraHttp } from "@/shared/lib/workora-http";

const http = runtimeConfig.workoraApiUrl
  ? new WorkoraHttp(runtimeConfig.workoraApiUrl)
  : undefined;

export const isDemoMode = !http;
export const authService =
  http && authConfig.apiEnabled
    ? new AuthService(new AuthRepositoryImpl(http))
    : undefined;
export const branchService = new BranchService(
  http ? new BranchRepositoryImpl(http) : demoBranchRepository,
);
export const spaceService = new SpaceService(
  http ? new SpaceRepositoryImpl(http) : demoSpaceRepository,
);
export const membershipService = new MembershipService(
  http
    ? new MembershipRepositoryImpl(http)
    : {
        async findMany() {
          return membershipPlans;
        },
      },
);
export const promotionService = new PromotionService(
  http
    ? new PromotionRepositoryImpl(http)
    : {
        async findMany() {
          return promotions;
        },
      },
);
export const faqService = new FaqService(
  http
    ? new FaqRepositoryImpl(http)
    : {
        async findMany() {
          return questions;
        },
      },
);
export const contactService = new ContactService(
  http
    ? new ContactRepositoryImpl(http)
    : {
        async findContactInfo() {
          return demoContact;
        },
      },
);
