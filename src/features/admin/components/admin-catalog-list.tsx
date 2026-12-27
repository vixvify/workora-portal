import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { SpaceFilters } from "./admin-filters";
import { formatNumber } from "@/shared/lib/format";
import {
  SPACE_STATUS_LABELS,
  SPACE_TYPE_LABELS,
  type AdminBranch,
  type AdminSpace,
} from "../admin";
import { AdminRoutes } from "../admin.routes";

export function AdminBranchList({
  branches,
}: Readonly<{ branches: readonly AdminBranch[] }>) {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <h1 className="text-3xl font-semibold text-ink">สาขา</h1>
        <Button href={AdminRoutes.branch("new")}>เพิ่มสาขา</Button>
      </div>
      {branches.length === 0 ? (
        <EmptyState title="ยังไม่มีสาขา" />
      ) : (
        <TableContainer className="admin-table">
          <Table className="w-full min-w-140 text-left text-sm">
            <TableHead className="bg-wash text-ink">
              <TableRow>
                <TableCell scope="col" className="p-3">
                  สาขา
                </TableCell>
                <TableCell scope="col" className="p-3">
                  เวลาเปิด–ปิด
                </TableCell>
                <TableCell scope="col" className="p-3">
                  สถานะ
                </TableCell>
                <TableCell scope="col" className="p-3">
                  จัดการ
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {branches.map((branch) => (
                <TableRow key={branch.id} className="border-t border-line">
                  <TableCell className="p-3">
                    <p className="font-semibold">{branch.name}</p>
                    <p className="text-muted">{branch.address}</p>
                  </TableCell>
                  <TableCell className="whitespace-nowrap p-3">
                    {branch.openTime}–{branch.closeTime} น.
                  </TableCell>
                  <TableCell className="whitespace-nowrap p-3">
                    {branch.isActive ? "เปิดใช้งาน" : "ปิดใช้งาน"}
                  </TableCell>
                  <TableCell className="p-3">
                    <Button
                      href={AdminRoutes.branch(branch.id)}
                      variant="outline"
                      size="small"
                      aria-label={`แก้ไข ${branch.name}`}
                    >
                      แก้ไข
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
}

type AdminSpaceListProps = Readonly<{
  spaces: readonly AdminSpace[];
  branches: readonly AdminBranch[];
  branch?: string;
}>;

export function AdminSpaceList({
  spaces,
  branches,
  branch,
}: AdminSpaceListProps) {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <h1 className="text-3xl font-semibold text-ink">พื้นที่</h1>
        <Button href={AdminRoutes.space("new")}>เพิ่มพื้นที่</Button>
      </div>
      <SpaceFilters
        key={branch}
        branch={branch}
        branches={branches.map(({ id, name }) => ({ id, name }))}
      />
      {spaces.length === 0 ? (
        <EmptyState title="ยังไม่มีพื้นที่" />
      ) : (
        <TableContainer className="admin-table">
          <Table className="w-full min-w-155 text-left text-sm">
            <TableHead className="bg-wash text-ink">
              <TableRow>
                <TableCell scope="col" className="p-3">
                  พื้นที่
                </TableCell>
                <TableCell scope="col" className="p-3">
                  ราคา/ชม.
                </TableCell>
                <TableCell scope="col" className="p-3">
                  ความจุ
                </TableCell>
                <TableCell scope="col" className="p-3">
                  สถานะ
                </TableCell>
                <TableCell scope="col" className="p-3">
                  จัดการ
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {spaces.map((space) => (
                <TableRow key={space.id} className="border-t border-line">
                  <TableCell className="p-3">
                    <p className="font-semibold">{space.name}</p>
                    <p className="text-muted">
                      {space.branchName} · {SPACE_TYPE_LABELS[space.type]}
                    </p>
                  </TableCell>
                  <TableCell className="p-3">
                    ฿{formatNumber(space.hourlyRate)}
                  </TableCell>
                  <TableCell className="p-3">{space.capacity} คน</TableCell>
                  <TableCell className="whitespace-nowrap p-3">
                    {SPACE_STATUS_LABELS[space.status]}
                  </TableCell>
                  <TableCell className="p-3">
                    <Button
                      href={AdminRoutes.space(space.id)}
                      variant="outline"
                      size="small"
                      aria-label={`แก้ไข ${space.name}`}
                    >
                      แก้ไข
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
}
