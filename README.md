# Workora Portal

Public coworking portal built with Next.js App Router, TypeScript, Tailwind CSS
v4, Material UI, React Hook Form and Zod. Use Node.js 24 for development and tests.

See [Portal documentation](docs/README.md) for local setup, testing and feature ownership.

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env.local`, start Workora Service, and open
[localhost:3000](http://localhost:3000). See [AGENTS.md](./AGENTS.md) for the
project structure and coding conventions.

## Connect Workora Service

Set `WORKORA_API_URL` in `.env.local` to the running Workora Service.
The HTTP client unwraps JSON responses and preserves HTTP status and API error codes. The feature
`*.schema.ts` files define the exact response fields.

| Method and path                                     | Contract                                                                                                                                        |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /api/spaces`                                   | Space array. Optional filters are `branch`, `type`, `date` (`YYYY-MM-DD`), `time` (start hour in Bangkok), `durationHours` (1–24), `people`, and `maxPrice` (THB/hour). |
| `GET /api/spaces/{id}`                              | Space or HTTP 404.                                                                                                                              |
| `GET /api/spaces/{id}/availability?date=YYYY-MM-DD` | Array of hourly `{ hour, available, status }` records for that date in Bangkok time.                                                                    |
| `GET /api/branches`                                 | Branch array. Coordinates are `[latitude, longitude]`.                                                                                          |
| `GET /api/branches/{id}`                            | Branch or HTTP 404.                                                                                                                             |
| `GET /api/membership/plans`                         | Membership plan array. A null `deskDays` means unlimited days.                                                                                  |
| `GET /api/promotions`                               | Promotion array.                                                                                                                                |
| `GET /api/faq`                                      | FAQ array.                                                                                                                                      |
| `GET /api/contact`                                  | Contact information with `name`, `email`, and `address`. Optional `phone` uses E.164 format.                                                    |

The catalog uses Workora Service. Branch and space IDs are GUIDs. Administrators
publish plans, promotions, frequently asked questions and contact details at
`/admin/content`. The Service uses its initial configuration until the first
publication. A stale editor must reload before publishing.

### Membership and operations

Use `/membership` to enroll, choose a branch for single-branch plans, check
remaining benefits and see past terms. Enrollment is a one-month mock purchase
with no automatic renewal. The booking confirmation shows the Service quote
and submits its total again for verification. Cancelling a future reservation
restores its benefits. Promotions are informational.

Administrators can review daily activity at `/admin`, look up active or expired
terms at `/admin/memberships` and search reservations at `/admin/bookings`.
Booking history and the administrator list filter before pagination.

For membership integration tests, use only an isolated Service database.
Load the catalog fixtures and set `WORKORA_TEST_API_URL`, `WORKORA_TEST_ADMIN_EMAIL`,
`WORKORA_TEST_ADMIN_PASSWORD`, `WORKORA_TEST_ROOM_ID`, `WORKORA_TEST_DESK_ID` and
`WORKORA_TEST_DATE`. Select a room and desk at the same branch with free slots
between 10:00 and 16:00 within this membership month. The sample identifiers end
in 0014 and 0011. Run `node --test tests/integration/membership-api.test.mjs`.
The test temporarily publishes a plan, restores the original content and leaves
test accounts and booking records in that isolated database.

### Accounts and Google OAuth

`/register` and `/login` call the authentication API through the portal server.
Set `WORKORA_API_URL` to enable credential authentication. For Google, set
`WORKORA_PORTAL_URL` to the portal's origin and allow the exact
`<WORKORA_PORTAL_URL>/api/auth/google/callback` URI in Workora Service and
Google Cloud. Use HTTPS outside loopback development.

| Method and path                  | Contract                                                                                                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `POST /api/auth/register`        | Accepts `{ name, email, password }` and returns 2xx when the account is created. Registration passwords have 15–128 Unicode characters.                                  |
| `POST /api/auth/login`           | Accepts `{ email, password }` and returns `{ token, expiresAt }` or HTTP 401.                                                                                            |
| `GET /api/auth/session`          | Accepts the bearer token and returns `{ id, name, email }` or HTTP 401 for an invalid session.                                                                           |
| `POST /api/auth/logout`          | Accepts the bearer token, revokes the session, and returns 2xx.                                                                                                          |
| `POST /api/auth/google/start`    | Accepts `{ redirectUri }` and returns `{ authorizationUrl, transaction }`. The Google authorization URL uses the code flow, S256 PKCE, and an unpredictable state value. |
| `POST /api/auth/google/callback` | Accepts `{ code, state, transaction, redirectUri }` and returns the same Workora session shape as credential login.                                                      |

Session expiry is ISO 8601 with a time zone. Workora session tokens, OAuth state,
and OAuth transaction identifiers use 32–2,048 URL-safe characters. Workora
Service must own rate limits, password hashing, and session expiry and
revocation. For Google, the service owns client credentials, allows only
configured callback URIs, verifies the one-time transaction, state, and
provider identity, and links users by a verified provider subject. Google
tokens stay on the service. The portal stores only the Workora session in
an HttpOnly cookie.

Google sign-in requires the OAuth client ID, client secret, and allowed callback
URI configured on Workora Service.

## Booking

On a space detail page, choose a date, an available start time, and a duration in
consecutive hours. Sign in to confirm. Workora Service calculates the total and
records a mock payment. Use `/bookings` to see your history and cancel a booking
before it starts. Confirmed reservations that have not ended support calendar download through `GET /api/bookings/{id}/calendar` on Workora Service.

Run `node --test tests/integration/booking-api.test.mjs` against an isolated API with
`WORKORA_TEST_API_URL`, `WORKORA_TEST_SPACE_ID`, and `WORKORA_TEST_DATE` set.

## Verify

GitHub Actions runs these checks with Node.js 24 on pushes to `main` and on
pull requests targeting `main` or `development`.

```sh
npm run check
```

## Catalog images

The landing-page photograph is saved as [hero-editorial.webp](./public/images/workora/hero-editorial.webp). It was generated with the built-in ImageGen tool using this prompt.

> Wide horizontal 3:2 editorial photograph for a contemporary Bangkok coworking studio website, clean art direction and natural documentary photography. An airy adaptive-reuse office in Bangkok, deep cobalt blue steel window frames along one side, late morning light across pale timber and terrazzo. In the midground two small groups of Thai coworkers at separate tables, one working on a laptop, one pair chatting casually, candid and unobtrusive, naturally scaled. Warm off-white plaster, a single chartreuse upholstered chair and deep indigo detail, leafy trees visible from the window. Architectural photograph from a standing viewpoint, generous space, composition readable when cropped at edges. Analog editorial tone, realistic fabric, soft daylight, restrained colors. No lettering, no logos, no decorative border, no collage, no graphic overlay.

The built-in ImageGen tool generated the workspace photographs in
[`public/images/workora`](./public/images/workora). The prompts were:

- “Create a seamless single 3:2 landscape editorial architecture photograph for a premium Bangkok coworking website, photorealistic. Sunlit spacious shared coworking studio, blond oak communal desks and modern black task chairs, large black-framed windows looking toward lush Bangkok greenery, exposed concrete ceiling, cream and muted warm olive seating, abundant warm afternoon daylight. Wide angle with real architectural depth, natural film color, sophisticated yet relaxed. No people, no text, no logos, no collage, no frames.”
- “Create one landscape 3:2 photographic contact sheet with four precisely equal photographs arranged in 2x2 grid, divided exactly at image center horizontally and vertically, with no border or padding. Each quadrant is a full independent editorial photograph of a premium Bangkok coworking interior. Top left: a bright open shared desk room with honey oak communal tables and lush potted plant. Top right: quiet contemporary eight-person boardroom, long dark table and glass wall. Bottom left: compact private office with four desks and textured cream walls. Bottom right: relaxed modern coworking lobby in warm terracotta and muted olive, concrete and glass. Consistent high-end natural photography, daylight, no people or lettering or logos. All quadrants designed to crop out as separate rectangular assets.”
