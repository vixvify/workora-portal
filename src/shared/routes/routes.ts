export const AppRoutes = {
  home: "/",
  spaces: "/spaces",
  spacesByType: (type: string) => `/spaces?${new URLSearchParams({ type })}`,
  space: (id: string, date?: string) =>
    `/spaces/${encodeURIComponent(id)}${date ? `?${new URLSearchParams({ date })}` : ""}`,
  branches: "/branches",
  branch: (id: string) => `/branches/${encodeURIComponent(id)}`,
  membership: "/membership",
  bookings: "/bookings",
  promotions: "/promotions",
  faq: "/faq",
  contact: "/contact",
  login: "/login",
  loginFor: (path: string) => `/login?${new URLSearchParams({ next: path })}`,
  register: "/register",
  googleCallback: "/api/auth/google/callback",
} as const;

export const primaryLinks = [
  { href: AppRoutes.spaces, label: "พื้นที่ทำงาน" },
  { href: AppRoutes.branches, label: "สาขา" },
  { href: AppRoutes.membership, label: "สมาชิก" },
  { href: AppRoutes.promotions, label: "โปรโมชั่น" },
];

export const supportLinks = [
  { href: AppRoutes.faq, label: "คำถามที่พบบ่อย" },
  { href: AppRoutes.contact, label: "ติดต่อเรา" },
];
