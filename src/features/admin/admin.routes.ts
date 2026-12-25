export const AdminRoutes = {
  home: "/admin",
  branches: "/admin/branches",
  branch: (id: string) => `/admin/branches/${encodeURIComponent(id)}`,
  spaces: "/admin/spaces",
  space: (id: string) => `/admin/spaces/${encodeURIComponent(id)}`,
  bookings: "/admin/bookings",
  api: {
    branches: "api/admin/branches",
    branch: (id: string) => `api/admin/branches/${encodeURIComponent(id)}`,
    spaces: "api/admin/spaces",
    space: (id: string) => `api/admin/spaces/${encodeURIComponent(id)}`,
    bookings: "api/admin/bookings",
  },
} as const;
