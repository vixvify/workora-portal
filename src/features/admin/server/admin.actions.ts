"use server";

import { revalidatePath } from "next/cache";
import { adminService } from "@/container";
import { appErrorMessage } from "@/shared/errors/app.error";
import { AppRoutes } from "@/shared/routes/routes";
import { parseForm, PublicIdSchema } from "@/shared/lib/validation";
import type { AdminFormResult } from "../admin";
import { AdminRoutes } from "../admin.routes";
import { AdminImageFormSchema, BranchFormSchema, SpaceFormSchema } from "../admin.schema";
import { requireAdmin } from "./admin-session";

export async function saveAdminRecord(kind: "branches" | "spaces", id: string | undefined, form: FormData): Promise<AdminFormResult> {
  const { token } = await requireAdmin();
  if (id !== undefined && !PublicIdSchema.safeParse(id).success) return { message: "ไม่พบรายการที่ต้องการ" };

  const image = form.get("image");
  const upload = image instanceof File && (image.name || image.size)
    ? AdminImageFormSchema.safeParse(image)
    : undefined;
  if (upload && !upload.success) return { message: upload.error.issues[0].message };

  try {
    switch (kind) {
      case "branches": {
        const parsed = parseForm(BranchFormSchema, form);
        if (!parsed.success) return { message: parsed.error.issues[0]?.message ?? "กรุณาตรวจสอบข้อมูลสาขา" };
        const branch = await adminService.saveBranch(token, id, parsed.data, upload?.data);
        revalidatePath(AppRoutes.branch(branch.id));
        break;
      }
      case "spaces": {
        const parsed = parseForm(SpaceFormSchema, form);
        if (!parsed.success) return { message: parsed.error.issues[0]?.message ?? "กรุณาตรวจสอบข้อมูลพื้นที่" };
        const space = await adminService.saveSpace(token, id, parsed.data, upload?.data);
        revalidatePath(AppRoutes.space(space.id));
        break;
      }
      default:
        return { message: "ไม่พบประเภทข้อมูลที่ต้องการ" };
    }
  } catch (error) {
    return { message: appErrorMessage(error, "บันทึกข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง") };
  }

  for (const path of [AppRoutes.home, AppRoutes.branches, AppRoutes.spaces, AdminRoutes.branches, AdminRoutes.spaces]) {
    revalidatePath(path);
  }
  return { saved: true };
}
