# Workora Portal

Public coworking portal built with Next.js App Router, TypeScript, Tailwind CSS
v4, Material UI, and Zod. Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The app starts with the included
demo catalog. Demo availability, offers, and contact details are illustrative.
See [AGENTS.md](./AGENTS.md) for the project structure and coding conventions.

## Connect Workora Service

Set `WORKORA_API_URL` in `.env.local` once the API implements the public portal
contract below. The repositories expect plain JSON in camelCase. The feature
`*.schema.ts` files define the exact response fields.

| Method and path                                     | Contract                                                                                                                                        |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /api/spaces`                                   | Space array. Optional filters are `branch`, `type`, `date` (`YYYY-MM-DD`), `time` (start hour in Bangkok), `people`, and `maxPrice` (THB/hour). |
| `GET /api/spaces/{id}`                              | Space or HTTP 404.                                                                                                                              |
| `GET /api/spaces/{id}/availability?date=YYYY-MM-DD` | Array of hourly `{ hour, available }` records for that date in Bangkok time.                                                                    |
| `GET /api/branches`                                 | Branch array. Coordinates are `[latitude, longitude]`.                                                                                          |
| `GET /api/branches/{id}`                            | Branch or HTTP 404.                                                                                                                             |
| `GET /api/membership/plans`                         | Membership plan array. A null `deskDays` means unlimited days.                                                                                  |
| `GET /api/promotions`                               | Promotion array.                                                                                                                                |
| `GET /api/faq`                                      | FAQ array.                                                                                                                                      |
| `GET /api/contact`                                  | Contact information with `name`, `email`, and `address`. Optional `phone` uses E.164 format.                                                    |

The current Workora Service exposes work items. The routes above define the
portal's integration contract and are exercised against a test HTTP service.

## Verify

GitHub Actions runs these checks with Node.js 24 on pushes to `main` and on
pull requests targeting `main` or `development`.

```sh
npm run lint
npm run typecheck
npm run build
```

## Catalog images

The built-in ImageGen tool generated the workspace photographs in
[`public/images/workora`](./public/images/workora). The prompts were:

- “Create a seamless single 3:2 landscape editorial architecture photograph for a premium Bangkok coworking website, photorealistic. Sunlit spacious shared coworking studio, blond oak communal desks and modern black task chairs, large black-framed windows looking toward lush Bangkok greenery, exposed concrete ceiling, cream and muted warm olive seating, abundant warm afternoon daylight. Wide angle with real architectural depth, natural film color, sophisticated yet relaxed. No people, no text, no logos, no collage, no frames.”
- “Create one landscape 3:2 photographic contact sheet with four precisely equal photographs arranged in 2x2 grid, divided exactly at image center horizontally and vertically, with no border or padding. Each quadrant is a full independent editorial photograph of a premium Bangkok coworking interior. Top left: a bright open shared desk room with honey oak communal tables and lush potted plant. Top right: quiet contemporary eight-person boardroom, long dark table and glass wall. Bottom left: compact private office with four desks and textured cream walls. Bottom right: relaxed modern coworking lobby in warm terracotta and muted olive, concrete and glass. Consistent high-end natural photography, daylight, no people or lettering or logos. All quadrants designed to crop out as separate rectangular assets.”
