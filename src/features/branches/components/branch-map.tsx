import type { Branch } from "../branch";
import { Icon } from "@/shared/components/ui/icon";

type BranchMapProps = {
  branches: readonly Branch[];
  demo: boolean;
};

export function BranchMap({ branches, demo }: BranchMapProps) {
  if (branches.length === 0) return null;

  const latitudes = branches.map(({ coordinates }) => coordinates[0]);
  const longitudes = branches.map(({ coordinates }) => coordinates[1]);
  const padding = branches.length === 1 ? 0.006 : 0.012;
  const bounds = [
    Math.min(...longitudes) - padding,
    Math.min(...latitudes) - padding,
    Math.max(...longitudes) + padding,
    Math.max(...latitudes) + padding,
  ];
  const query = new URLSearchParams({
    bbox: bounds.join(","),
    layer: "mapnik",
  });
  if (branches.length === 1)
    query.set("marker", branches[0].coordinates.join(","));

  return (
    <section className="surface-panel p-5 sm:p-6">
      <h2 className="text-xl font-bold">
        แผนที่{branches.length === 1 ? "สาขา" : "และการเดินทาง"}
      </h2>
      {demo && (
        <p className="mt-2 text-sm text-muted">
          พิกัดตัวอย่างแสดงย่านของแต่ละสาขา
        </p>
      )}
      <iframe
        title={
          branches.length === 1
            ? `แผนที่ ${branches[0].name}`
            : "แผนที่ย่านของสาขา Workora"
        }
        src={`https://www.openstreetmap.org/export/embed.html?${query}`}
        loading="lazy"
        className="mt-4 h-64 w-full rounded-xl border border-line bg-canvas"
      />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        {branches.map(({ id, name, coordinates: [latitude, longitude] }) => (
          <li key={id}>
            <a
              href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-brand hover:underline"
            >
              <Icon name="location" /> เปิดแผนที่ {name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
