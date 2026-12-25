"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import { Input, Select } from "@/shared/components/ui/input";
import { MediaImage } from "@/shared/components/ui/media-image";
import {
  SPACE_STATUS_LABELS,
  SPACE_TYPE_LABELS,
  type AdminBranch,
  type AdminSpace,
} from "../admin";
import { AdminRoutes } from "../admin.routes";
import { ADMIN_IMAGE_TYPES, AdminImageFormSchema } from "../admin.schema";
import { saveAdminRecord } from "../server/admin.actions";

type AdminCatalogFormProps = Readonly<
  | { kind: "branches"; record?: AdminBranch }
  | { kind: "spaces"; record?: AdminSpace; branches: readonly AdminBranch[] }
>;

export function AdminCatalogForm(props: AdminCatalogFormProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [fileSelected, setFileSelected] = useState(false);
  const [removeImage, setRemoveImage] = useState(false);
  const [imageError, setImageError] = useState<string>();
  const { kind, record } = props;
  const list = kind === "branches" ? AdminRoutes.branches : AdminRoutes.spaces;
  const subject = kind === "branches" ? "สาขา" : "พื้นที่";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || imageError) return;
    const form = new FormData(event.currentTarget);
    const image = form.get("image");
    if (image instanceof File && image.name === "" && image.size === 0)
      form.delete("image");

    startTransition(async () => {
      try {
        const result = await saveAdminRecord(kind, record?.id, form);
        if (!result.saved) {
          toast.error(result.message ?? "บันทึกข้อมูลไม่สำเร็จ");
          return;
        }
        toast.success(`บันทึก${subject}เรียบร้อยแล้ว`);
        router.push(list);
      } catch {
        toast.error("บันทึกข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง");
      }
    });
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <h1 className="text-3xl font-medium text-brand">
          {record ? "แก้ไข" : "เพิ่ม"}
          {subject}
        </h1>
        <Button href={list} variant="outline">
          กลับไปหน้ารายการ
        </Button>
      </div>
      <form
        onSubmit={submit}
        className="admin-catalog-form rounded-sm border border-line bg-surface p-5 sm:p-6"
      >
        <input type="hidden" name="updatedAt" value={record?.updatedAt ?? ""} />
        <fieldset disabled={pending} className="grid gap-5">
          <Input
            name="name"
            label={`ชื่อ${subject}`}
            defaultValue={record?.name}
            required
            maxLength={150}
            placeholder={
              kind === "branches"
                ? "เช่น Workora อารีย์"
                : "เช่น ห้องประชุม Studio A"
            }
          />
          <label className="field-label">
            รายละเอียด
            <textarea
              name="description"
              defaultValue={record?.description ?? ""}
              maxLength={4000}
              placeholder={
                kind === "branches"
                  ? "เช่น พื้นที่ทำงานใกล้ BTS อารีย์"
                  : "เช่น ห้องประชุมพร้อมจอสำหรับนำเสนอ"
              }
              rows={3}
              className="field-control h-auto py-2"
            />
          </label>
          {props.kind === "branches" ? (
            <BranchFields record={props.record} />
          ) : (
            <SpaceFields record={props.record} branches={props.branches} />
          )}
          <div className="grid gap-3 border-t border-line pt-4">
            {record?.imageUrl && !removeImage && (
              <div className="relative aspect-video w-full max-w-80 overflow-hidden rounded-sm bg-wash">
                <MediaImage
                  src={record.imageUrl}
                  alt={record.imageAlt ?? record.name}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            )}
            <Input
              name="image"
              type="file"
              label="รูปภาพ"
              accept={ADMIN_IMAGE_TYPES.join(",")}
              error={imageError}
              className="file:mr-3 file:border-0 file:bg-wash file:px-2 file:py-2 file:text-ink"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                const parsed = file
                  ? AdminImageFormSchema.safeParse(file)
                  : undefined;
                setFileSelected(Boolean(file));
                if (file) setRemoveImage(false);
                setImageError(
                  parsed && !parsed.success
                    ? parsed.error.issues[0]?.message
                    : undefined,
                );
              }}
            />
            <p className="text-sm text-muted">
              JPEG, PNG หรือ WebP ขนาดไม่เกิน 5 MB
            </p>
            {record?.imageUrl && (
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="removeImage"
                  checked={removeImage}
                  disabled={fileSelected}
                  onChange={(event) => setRemoveImage(event.target.checked)}
                />{" "}
                นำรูปปัจจุบันออก
              </label>
            )}
            <Input
              name="imageAlt"
              label="ข้อความอธิบายรูป"
              defaultValue={record?.imageAlt ?? ""}
              maxLength={150}
              placeholder={
                kind === "branches"
                  ? "เช่น ทางเข้าสาขาอารีย์"
                  : "เช่น ห้องประชุมพร้อมโต๊ะและจอทีวี"
              }
            />
          </div>
          <div className="flex justify-end border-t border-line pt-4">
            <Button type="submit" disabled={pending || Boolean(imageError)}>
              {pending ? "กำลังบันทึก…" : "บันทึก"}
            </Button>
          </div>
        </fieldset>
      </form>
    </div>
  );
}

function BranchFields({ record }: Readonly<{ record?: AdminBranch }>) {
  return (
    <>
      <Input
        name="address"
        label="ที่อยู่"
        placeholder="เช่น 123 ถนนพหลโยธิน กรุงเทพฯ"
        required
        defaultValue={record?.address}
        maxLength={1000}
      />
      <div className="grid items-start gap-4 sm:grid-cols-2">
        <Input
          name="district"
          label="ย่าน"
          placeholder="เช่น อารีย์"
          defaultValue={record?.district ?? ""}
          maxLength={150}
        />
        <Input
          name="transit"
          label="การเดินทาง"
          placeholder="เช่น BTS อารีย์ ทางออก 3"
          defaultValue={record?.transit ?? ""}
          maxLength={250}
        />
        <Input
          name="latitude"
          type="number"
          step="any"
          min={-85}
          max={85}
          label="ละติจูด"
          placeholder="เช่น 13.7797"
          defaultValue={record?.latitude ?? ""}
        />
        <Input
          name="longitude"
          type="number"
          step="any"
          min={-180}
          max={180}
          label="ลองจิจูด"
          placeholder="เช่น 100.5449"
          defaultValue={record?.longitude ?? ""}
        />
        <Input
          name="openTime"
          type="time"
          label="เวลาเปิด"
          required
          defaultValue={record?.openTime ?? "09:00"}
        />
        <Input
          name="closeTime"
          type="time"
          label="เวลาปิด"
          required
          defaultValue={record?.closeTime ?? "18:00"}
        />
        <Select
          name="isActive"
          label="สถานะ"
          defaultValue={String(record?.isActive ?? false)}
        >
          <option value="true">เปิดใช้งาน</option>
          <option value="false">ปิดใช้งาน</option>
        </Select>
      </div>
    </>
  );
}

function SpaceFields({
  record,
  branches,
}: Readonly<{ record?: AdminSpace; branches: readonly AdminBranch[] }>) {
  return (
    <>
      <div className="grid items-start gap-4 sm:grid-cols-2">
        {record && (
          <input type="hidden" name="branchId" value={record.branchId} />
        )}
        <Select
          name="branchId"
          label="สาขา"
          required
          disabled={Boolean(record)}
          defaultValue={record?.branchId ?? ""}
        >
          <option value="" disabled>
            เลือกสาขา
          </option>
          {branches.map((branch) => (
            <option key={branch.id} value={branch.id}>
              {branch.name}
            </option>
          ))}
        </Select>
        <Select
          name="type"
          label="ประเภทพื้นที่"
          defaultValue={record?.type ?? "HotDesk"}
        >
          {Object.entries(SPACE_TYPE_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
        <Input
          name="floor"
          label="ชั้น"
          type="number"
          min={-20}
          max={200}
          required
          defaultValue={record?.floor}
          placeholder="เช่น 1"
        />
        <Input
          name="capacity"
          label="ความจุ (คน)"
          type="number"
          min={1}
          max={1000}
          required
          defaultValue={record?.capacity}
          placeholder="เช่น 6"
        />
        <Input
          name="hourlyRate"
          label="ราคา (บาท/ชม.)"
          type="number"
          step="0.01"
          min={0}
          max={1000000}
          required
          defaultValue={record?.hourlyRate}
          placeholder="เช่น 250"
        />
        <Select
          name="status"
          label="สถานะ"
          defaultValue={record?.status ?? "Inactive"}
        >
          {Object.entries(SPACE_STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </div>
      <label className="field-label">
        สิ่งอำนวยความสะดวก (บรรทัดละหนึ่งรายการ)
        <textarea
          name="amenities"
          defaultValue={record?.amenities.join("\n")}
          rows={3}
          placeholder={"Wi-Fi\nจอทีวี\nปลั๊กไฟ"}
          className="field-control h-auto py-2"
        />
      </label>
    </>
  );
}
