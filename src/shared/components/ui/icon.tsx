import SvgIcon from "@mui/material/SvgIcon";

const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  location:
    "M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  people:
    "M16 20v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4M10 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-8a4 4 0 0 1 0 8",
  search: "m20 20-4-4m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
  clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  desk: "M3 10h18M5 10v9m14-9v9M8 4h8v6H8z",
  meeting: "M4 5h16v10H4zM12 15v5m-4 0h8",
  office: "M5 21V3h14v18M3 21h18M9 7h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1",
  check: "m5 12 4 4L19 6",
  plus: "M12 5v14M5 12h14",
  menu: "M4 6h16M4 12h16M4 18h16",
};

export function Icon({
  name,
  className,
}: Readonly<{ name: keyof typeof paths; className?: string }>) {
  return (
    <SvgIcon aria-hidden="true" className={className} fontSize="inherit">
      <path
        d={paths[name]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
