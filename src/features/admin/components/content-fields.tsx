import MenuItem from "@mui/material/MenuItem";
import { Select } from "@/shared/components/ui/select";
import { Input, Textarea } from "@/shared/components/ui/input";
import { useAdminField } from "../hooks/use-admin-field";
import type {
  ContentFormValues,
  ContentSection,
  PortalContent,
} from "../content.schema";

type ContentFieldsProps = {
  content: PortalContent;
  section: ContentSection;
  id?: string;
};

export function ContentFields({ content, section, id }: ContentFieldsProps) {
  const { field, control } = useAdminField<ContentFormValues>();
  switch (section) {
    case "plans": {
      const plan = content.plans.find((item) => item.id === id);
      return (
        <>
          <Input
            label="ชื่อแพ็กเกจ"
            {...field("fields.name")}
            placeholder="เช่น Flex 10"
            required
            maxLength={150}
            defaultValue={plan?.name}
          />
          <Input
            label="ราคาต่อเดือน (บาท)"
            type="number"
            min={0}
            max={1000000}
            {...field("fields.monthlyPrice")}
            placeholder="เช่น 1500"
            required
            defaultValue={plan?.monthlyPrice}
          />
          <Input
            label="จำนวนวันใช้โต๊ะ (เว้นว่างถ้าไม่จำกัด)"
            {...field("fields.deskDays")}
            type="number"
            min={1}
            max={31}
            placeholder="เช่น 10"
            defaultValue={plan?.deskDays ?? ""}
          />
          <Input
            label="ชั่วโมงห้องประชุม"
            {...field("fields.meetingHours")}
            type="number"
            min={0}
            max={744}
            placeholder="เช่น 4"
            required
            defaultValue={plan?.meetingHours}
          />
          <Select
            label="สาขาที่ใช้สิทธิ์ได้"
            name="fields.allBranches"
            control={control}
            defaultValue={plan?.allBranches === false ? "one" : "all"}
          >
            <MenuItem value="all">ทุกสาขา</MenuItem>
            <MenuItem value="one">เลือกหนึ่งสาขาเมื่อสมัคร</MenuItem>
          </Select>
          <Textarea
            className="sm:col-span-2"
            {...field("fields.description")}
            label="รายละเอียด"
            placeholder="เช่น สำหรับคนที่เข้ามาทำงานสัปดาห์ละ 2 วัน"
            defaultValue={plan?.description}
            maxLength={2000}
          />
        </>
      );
    }
    case "promotions": {
      const promo = content.promotions.find((item) => item.id === id);
      return (
        <>
          <Input
            {...field("fields.title")}
            label="ชื่อโปรโมชั่น"
            placeholder="เช่น ต้อนรับสมาชิกใหม่"
            required
            maxLength={150}
            defaultValue={promo?.title}
          />
          <Input
            {...field("fields.offer")}
            label="ข้อเสนอ"
            placeholder="เช่น รับกาแฟฟรี 1 แก้ว"
            required
            maxLength={250}
            defaultValue={promo?.offer}
          />
          <Textarea
            className="sm:col-span-2"
            {...field("fields.description")}
            label="รายละเอียด"
            placeholder="เช่น แสดงหลักฐานการจองที่เคาน์เตอร์"
            defaultValue={promo?.description}
            maxLength={2000}
          />
          <Textarea
            className="sm:col-span-2"
            {...field("fields.terms")}
            label="เงื่อนไข (บรรทัดละข้อ)"
            placeholder="เช่น จำกัด 1 สิทธิ์ต่อคน"
            maxLength={15030}
            defaultValue={promo?.terms.join("\n")}
          />
        </>
      );
    }
    case "faq": {
      const item = content.faq.find((entry) => entry.id === id);
      return (
        <>
          <div className="sm:col-span-2">
            <Input
              {...field("fields.question")}
              label="คำถาม"
              placeholder="เช่น ยกเลิกการจองได้เมื่อไร"
              required
              maxLength={300}
              defaultValue={item?.question}
            />
          </div>
          <Textarea
            className="sm:col-span-2"
            {...field("fields.answer")}
            label="คำตอบ"
            placeholder="เช่น ยกเลิกได้ก่อนถึงเวลาเริ่มจอง"
            required
            maxLength={3000}
            defaultValue={item?.answer}
          />
        </>
      );
    }
    case "contact":
      return (
        <>
          <Input
            {...field("fields.name")}
            label="ชื่อผู้ให้บริการ"
            placeholder="เช่น Workora"
            required
            maxLength={150}
            defaultValue={content.contact?.name}
          />
          <Input
            {...field("fields.email")}
            label="อีเมล"
            type="email"
            placeholder="เช่น contact@example.com"
            required
            defaultValue={content.contact?.email}
          />
          <Input
            {...field("fields.phone")}
            label="โทรศัพท์พร้อมรหัสประเทศ (ไม่บังคับ)"
            type="tel"
            placeholder="เช่น +6621234567"
            defaultValue={content.contact?.phone ?? ""}
          />
          <Textarea
            className="sm:col-span-2"
            {...field("fields.address")}
            label="ที่อยู่"
            placeholder="เช่น 123 ถนนพหลโยธิน กรุงเทพฯ"
            required
            maxLength={1000}
            defaultValue={content.contact?.address}
          />
        </>
      );
  }
}
