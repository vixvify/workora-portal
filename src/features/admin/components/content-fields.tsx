import { Input, Select } from "@/shared/components/ui/input";
import type { ContentSection, PortalContent } from "../content.schema";

type ContentFieldsProps = {
  content: PortalContent;
  section: ContentSection;
  id?: string;
};

type TextAreaProps = {
  name: string;
  label: string;
  placeholder: string;
  value?: string;
  limit?: number;
  required?: boolean;
};

function TextArea({ name, label, value, placeholder, limit = 2000, required }: TextAreaProps) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-ink sm:col-span-2">
      {label}
      <textarea name={name} className="field-control h-24 py-2" placeholder={placeholder}
        defaultValue={value} required={required} maxLength={limit} />
    </label>
  );
}

export function ContentFields({ content, section, id }: ContentFieldsProps) {
  switch (section) {
    case "plans": {
      const plan = content.plans.find((item) => item.id === id);
      return (
        <>
          <Input label="ชื่อแพ็กเกจ" name="name" placeholder="เช่น Flex 10" required maxLength={150} defaultValue={plan?.name} />
          <Input label="ราคาต่อเดือน (บาท)" type="number" min={0} max={1000000} name="monthlyPrice"
            placeholder="เช่น 1500" required defaultValue={plan?.monthlyPrice} />
          <Input label="จำนวนวันใช้โต๊ะ (เว้นว่างถ้าไม่จำกัด)" name="deskDays" type="number" min={1} max={31}
            placeholder="เช่น 10" defaultValue={plan?.deskDays ?? ""} />
          <Input label="ชั่วโมงห้องประชุม" name="meetingHours" type="number" min={0} max={744}
            placeholder="เช่น 4" required defaultValue={plan?.meetingHours} />
          <Select label="สาขาที่ใช้สิทธิ์ได้" name="allBranches" defaultValue={plan?.allBranches === false ? "one" : "all"}>
            <option value="all">ทุกสาขา</option>
            <option value="one">เลือกหนึ่งสาขาเมื่อสมัคร</option>
          </Select>
          <TextArea name="description" label="รายละเอียด" placeholder="เช่น สำหรับคนที่เข้ามาทำงานสัปดาห์ละ 2 วัน" value={plan?.description} />
        </>
      );
    }
    case "promotions": {
      const promo = content.promotions.find((item) => item.id === id);
      return (
        <>
          <Input name="title" label="ชื่อโปรโมชั่น" placeholder="เช่น ต้อนรับสมาชิกใหม่" required maxLength={150} defaultValue={promo?.title} />
          <Input name="offer" label="ข้อเสนอ" placeholder="เช่น รับกาแฟฟรี 1 แก้ว" required maxLength={250} defaultValue={promo?.offer} />
          <TextArea name="description" label="รายละเอียด" placeholder="เช่น แสดงหลักฐานการจองที่เคาน์เตอร์" value={promo?.description} />
          <TextArea name="terms" label="เงื่อนไข (บรรทัดละข้อ)" placeholder="เช่น จำกัด 1 สิทธิ์ต่อคน" limit={15030} value={promo?.terms.join("\n")} />
        </>
      );
    }
    case "faq": {
      const item = content.faq.find((entry) => entry.id === id);
      return (
        <>
          <div className="sm:col-span-2">
            <Input name="question" label="คำถาม" placeholder="เช่น ยกเลิกการจองได้เมื่อไร" required maxLength={300} defaultValue={item?.question} />
          </div>
          <TextArea name="answer" label="คำตอบ" placeholder="เช่น ยกเลิกได้ก่อนถึงเวลาเริ่มจอง" required limit={3000} value={item?.answer} />
        </>
      );
    }
    case "contact":
      return (
        <>
          <Input name="name" label="ชื่อผู้ให้บริการ" placeholder="เช่น Workora" required maxLength={150} defaultValue={content.contact?.name} />
          <Input name="email" label="อีเมล" type="email" placeholder="เช่น contact@example.com" required defaultValue={content.contact?.email} />
          <Input name="phone" label="โทรศัพท์พร้อมรหัสประเทศ (ไม่บังคับ)" type="tel" placeholder="เช่น +6621234567"
            pattern="\+[1-9][0-9]{1,14}" defaultValue={content.contact?.phone ?? ""} />
          <TextArea name="address" label="ที่อยู่" placeholder="เช่น 123 ถนนพหลโยธิน กรุงเทพฯ" required limit={1000} value={content.contact?.address} />
        </>
      );
  }
}
