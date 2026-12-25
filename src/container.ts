import "server-only";
import { AdminRepositoryImpl } from "@/features/admin/server/admin.repository";
import { AdminService } from "@/features/admin/server/admin.service";
import { authConfig } from "@/features/auth/server/auth.config";
import { AuthRepositoryImpl } from "@/features/auth/server/auth.repository";
import { AuthService } from "@/features/auth/server/auth.service";
import { BookingRepositoryImpl } from "@/features/bookings/server/booking.repository";
import { BookingService } from "@/features/bookings/server/booking.service";
import { BranchRepositoryImpl } from "@/features/branches/server/branch.repository";
import { BranchService } from "@/features/branches/server/branch.service";
import { ContactRepositoryImpl } from "@/features/contact/server/contact.repository";
import { ContactService } from "@/features/contact/server/contact.service";
import { FaqRepositoryImpl } from "@/features/faq/server/faq.repository";
import { FaqService } from "@/features/faq/server/faq.service";
import { MembershipRepositoryImpl } from "@/features/membership/server/membership.repository";
import { MembershipService } from "@/features/membership/server/membership.service";
import { PromotionRepositoryImpl } from "@/features/promotions/server/promotion.repository";
import { PromotionService } from "@/features/promotions/server/promotion.service";
import { SpaceRepositoryImpl } from "@/features/spaces/server/space.repository";
import { SpaceService } from "@/features/spaces/server/space.service";
import { runtimeConfig } from "@/shared/config/runtime";
import { WorkoraHttp } from "@/shared/lib/workora-http";

const http = new WorkoraHttp(runtimeConfig.workoraApiUrl);

export const adminService = new AdminService(new AdminRepositoryImpl(http));

export const authService = authConfig.apiEnabled
  ? new AuthService(new AuthRepositoryImpl(http))
  : undefined;
export const bookingService = new BookingService(new BookingRepositoryImpl(http));
export const branchService = new BranchService(new BranchRepositoryImpl(http));
export const spaceService = new SpaceService(new SpaceRepositoryImpl(http));
export const membershipService = new MembershipService(
  new MembershipRepositoryImpl(http),
);
export const promotionService = new PromotionService(
  new PromotionRepositoryImpl(http),
);
export const faqService = new FaqService(new FaqRepositoryImpl(http));
export const contactService = new ContactService(
  new ContactRepositoryImpl(http),
);
