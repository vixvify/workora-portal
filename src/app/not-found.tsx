import { ContentContainer } from "@/shared/components/layout/content-container";
import { Button } from "@/shared/components/ui/button";
import { AppRoutes } from "@/shared/routes/routes";

export default function NotFound() {
  return (
    <ContentContainer contentWidth="narrow" className="py-16 text-center">
      <h1 className="text-3xl font-bold">ไม่พบหน้าที่คุณต้องการ</h1>
      <p className="mt-3 text-muted">
        ลองกลับไปหน้าแรกเพื่อค้นหาพื้นที่หรือสาขา
      </p>
      <Button href={AppRoutes.home} className="mt-6">
        กลับหน้าแรก
      </Button>
    </ContentContainer>
  );
}
