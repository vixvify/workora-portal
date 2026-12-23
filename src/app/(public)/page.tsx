import { connection } from "next/server";
import { branchService, promotionService, spaceService } from "@/container";
import { HomePage } from "@/features/home/components/home-page";
import { bangkokToday } from "@/shared/lib/format";

export default async function Page() {
  await connection();
  const [branches, spaces, promotions] = await Promise.all([
    branchService.getBranches(),
    spaceService.getSpaces(),
    promotionService.getPromotions(),
  ]);

  return (
    <HomePage
      branches={branches}
      spaces={spaces}
      promotion={promotions[0]}
      today={bangkokToday()}
    />
  );
}
