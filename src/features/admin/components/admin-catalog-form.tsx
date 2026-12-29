"use client";
import { unstable_rethrow } from "next/navigation";
import { ADMIN_MESSAGES } from "../admin.constants";

import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { ImageInput } from "@/shared/components/ui/image-input";
import { Picker } from "@/shared/components/ui/picker";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, useWatch, Controller } from "react-hook-form";
import { z } from "zod";
import { useAdminField } from "../hooks/use-admin-field";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import MenuItem from "@mui/material/MenuItem";
import { Select } from "@/shared/components/ui/select";
import { Input, Textarea } from "@/shared/components/ui/input";
import { MediaImage } from "@/shared/components/ui/media-image";
import {
  SPACE_STATUS_LABELS,
  SPACE_TYPE_LABELS,
  type AdminBranch,
  type AdminSpace,
} from "../admin";
import { AdminRoutes } from "../admin.routes";
import {
  ADMIN_IMAGE_TYPES,
  AdminCatalogSchema,
  type CatalogFormValues,
} from "../admin.schema";
import { saveAdminRecord } from "../server/admin.actions";

type AdminCatalogFormProps = Readonly<
  | { kind: "branches"; record?: AdminBranch }
  | { kind: "spaces"; record?: AdminSpace; branches: readonly AdminBranch[] }
>;

export function AdminCatalogForm(props: AdminCatalogFormProps) {
  const router = useRouter();
  const { kind, record } = props;
  const form = useForm<CatalogFormValues>({
    resolver: zodResolver(
      AdminCatalogSchema,
      { error: z.locales.th().localeError },
      { raw: true },
    ),
    mode: "onTouched",
    defaultValues: {
      kind,
      updatedAt: record?.updatedAt ?? "",
      removeImage: false,
    },
  });
  const {
    control,
    register,
    setValue,
    formState: { isSubmitting: pending, errors },
  } = form;
  const [image, removeImage] = useWatch({
    control,
    name: ["image", "removeImage"],
  });
  const list = kind === "branches" ? AdminRoutes.branches : AdminRoutes.spaces;
  const subject = kind === "branches" ? "สาขา" : "พื้นที่";

  const submit = form.handleSubmit(async (input) => {
    try {
      const result = await saveAdminRecord(record?.id, input);
      if (!result.saved) {
        toast.error(result.message ?? ADMIN_MESSAGES.saveFailed);
        return;
      }
      toast.success(ADMIN_MESSAGES.saveSuccess(subject));
      router.push(list);
    } catch (error) {
      unstable_rethrow(error);
      toast.error(ADMIN_MESSAGES.saveFailed);
    }
  });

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
      <FormProvider {...form}>
        <form
          noValidate
          onSubmit={submit}
          className="admin-catalog-form surface-panel p-5 sm:p-6"
        >
          <fieldset disabled={pending} className="grid gap-5">
            <Input
              {...register("name")}
              error={errors.name?.message}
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
            <Textarea
              label="รายละเอียด"
              {...register("description")}
              error={errors.description?.message}
              defaultValue={record?.description ?? ""}
              maxLength={4000}
              placeholder={
                kind === "branches"
                  ? "เช่น พื้นที่ทำงานใกล้ BTS อารีย์"
                  : "เช่น ห้องประชุมพร้อมจอสำหรับนำเสนอ"
              }
              rows={3}
            />
            {props.kind === "branches" ? (
              <BranchFields record={props.record} />
            ) : (
              <SpaceFields record={props.record} branches={props.branches} />
            )}
            <div className="grid gap-3 border-t border-line pt-4">
              {record?.imageUrl && !removeImage && (
                <div className="relative aspect-video w-full max-w-80 overflow-hidden rounded-2xl bg-wash">
                  <MediaImage
                    src={record.imageUrl}
                    alt={record.imageAlt ?? record.name}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
              )}
              <Controller
                name="image"
                control={control}
                render={({ field: { name, ref, onBlur }, fieldState }) => (
                  <ImageInput
                    name={name}
                    ref={ref}
                    onBlur={onBlur}
                    label="รูปภาพ"
                    accept={ADMIN_IMAGE_TYPES.join(",")}
                    error={fieldState.error?.message}
                    value={image}
                    onChange={(file) => {
                      setValue("image", file, {
                        shouldValidate: true,
                        shouldDirty: true,
                      });
                      if (file) setValue("removeImage", false);
                    }}
                  />
                )}
              />
              <p className="text-sm text-muted">
                JPEG, PNG หรือ WebP ขนาดไม่เกิน 5 MB
              </p>
              {record?.imageUrl && (
                <Controller
                  name="removeImage"
                  control={control}
                  render={({ field: { ref, value, ...input } }) => (
                    <FormControlLabel
                      label="นำรูปปัจจุบันออก"
                      control={
                        <Checkbox
                          {...input}
                          checked={value}
                          disabled={Boolean(image)}
                          slotProps={{ input: { ref } }}
                        />
                      }
                    />
                  )}
                />
              )}
              <Input
                {...register("imageAlt")}
                error={errors.imageAlt?.message}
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
              <Button type="submit" disabled={pending || Boolean(errors.image)}>
                {pending ? "กำลังบันทึก…" : "บันทึก"}
              </Button>
            </div>
          </fieldset>
        </form>
      </FormProvider>
    </div>
  );
}

function BranchFields({ record }: Readonly<{ record?: AdminBranch }>) {
  const { field, control } = useAdminField<CatalogFormValues>();
  return (
    <>
      <Input
        {...field("address")}
        label="ที่อยู่"
        placeholder="เช่น 123 ถนนพหลโยธิน กรุงเทพฯ"
        required
        defaultValue={record?.address}
        maxLength={1000}
      />
      <div className="grid items-start gap-4 sm:grid-cols-2">
        <Input
          {...field("district")}
          label="ย่าน"
          placeholder="เช่น อารีย์"
          defaultValue={record?.district ?? ""}
          maxLength={150}
        />
        <Input
          {...field("transit")}
          label="การเดินทาง"
          placeholder="เช่น BTS อารีย์ ทางออก 3"
          defaultValue={record?.transit ?? ""}
          maxLength={250}
        />
        <Input
          {...field("latitude")}
          type="number"
          step="any"
          min={-85}
          max={85}
          label="ละติจูด"
          placeholder="เช่น 13.7797"
          defaultValue={record?.latitude ?? ""}
        />
        <Input
          {...field("longitude")}
          type="number"
          step="any"
          min={-180}
          max={180}
          label="ลองจิจูด"
          placeholder="เช่น 100.5449"
          defaultValue={record?.longitude ?? ""}
        />
        <Picker
          kind="time"
          control={control}
          name="openTime"
          rules={{ deps: "closeTime" }}
          label="เวลาเปิด"
          required
          defaultValue={record?.openTime ?? "09:00"}
        />
        <Picker
          kind="time"
          control={control}
          name="closeTime"
          label="เวลาปิด"
          required
          defaultValue={record?.closeTime ?? "18:00"}
        />
        <Select
          name="isActive"
          control={control}
          label="สถานะ"
          defaultValue={record?.isActive ? "true" : "false"}
        >
          <MenuItem value="true">เปิดใช้งาน</MenuItem>
          <MenuItem value="false">ปิดใช้งาน</MenuItem>
        </Select>
      </div>
    </>
  );
}

function SpaceFields({
  record,
  branches,
}: Readonly<{ record?: AdminSpace; branches: readonly AdminBranch[] }>) {
  const { field, control } = useAdminField<CatalogFormValues>();
  return (
    <>
      <div className="grid items-start gap-4 sm:grid-cols-2">
        <Select
          name="branchId"
          control={control}
          label="สาขา"
          required
          disabled={Boolean(record)}
          defaultValue={record?.branchId ?? ""}
        >
          <MenuItem value="" disabled sx={{ display: "none" }}>
            เลือกสาขา
          </MenuItem>
          {branches.map((branch) => (
            <MenuItem key={branch.id} value={branch.id}>
              {branch.name}
            </MenuItem>
          ))}
        </Select>
        <Select
          name="type"
          control={control}
          label="ประเภทพื้นที่"
          defaultValue={record?.type ?? "HotDesk"}
        >
          {Object.entries(SPACE_TYPE_LABELS).map(([value, label]) => (
            <MenuItem key={value} value={value}>
              {label}
            </MenuItem>
          ))}
        </Select>
        <Input
          {...field("floor")}
          label="ชั้น"
          type="number"
          min={-20}
          max={200}
          required
          defaultValue={record?.floor}
          placeholder="เช่น 1"
        />
        <Input
          {...field("capacity")}
          label="ความจุ (คน)"
          type="number"
          min={1}
          max={1000}
          required
          defaultValue={record?.capacity}
          placeholder="เช่น 6"
        />
        <Input
          {...field("hourlyRate")}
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
          control={control}
          label="สถานะ"
          defaultValue={record?.status ?? "Inactive"}
        >
          {Object.entries(SPACE_STATUS_LABELS).map(([value, label]) => (
            <MenuItem key={value} value={value}>
              {label}
            </MenuItem>
          ))}
        </Select>
      </div>
      <Textarea
        label="สิ่งอำนวยความสะดวก (บรรทัดละหนึ่งรายการ)"
        {...field("amenities")}
        defaultValue={record?.amenities.join("\n")}
        rows={3}
        placeholder={"Wi-Fi\nจอทีวี\nปลั๊กไฟ"}
      />
    </>
  );
}
