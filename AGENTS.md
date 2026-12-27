# Workora Portal

Workora is a Thai-language portal for coworking spaces across multiple branches. The
public site covers discovering desks, meeting rooms and private offices, viewing
availability, managing accounts, comparing membership plans, and finding contact details. Workora
Service owns persistence and will own booking, membership enrollment, and branch
administration.

## Structure

```text
src/
├── app/                         # Next.js routes, layouts, boundaries, and actions
│   ├── (auth)/                   # Sign-in and registration with their own shell
│   └── (public)/                 # Public pages with MainLayout
├── features/
│   ├── auth/
│   ├── branches/
│   ├── contact/
│   ├── faq/
│   ├── home/
│   ├── membership/
│   ├── promotions/
│   └── spaces/
│       ├── components/          # Feature-owned UI
│       ├── server/
│       │   ├── space.repository.port.ts
│       │   ├── space.repository.ts
│       │   └── space.service.ts
│       ├── space.schema.ts
│       └── space.ts
├── shared/
│   ├── components/
│   │   ├── layout/              # MainLayout, Navbar, Footer, ContentContainer
│   │   └── ui/                  # Buttons, fields, headings, icons, and media
│   ├── config/                  # Server runtime configuration
│   ├── lib/                     # HTTP, validation, and formatting
│   ├── routes/                  # AppRoutes and public navigation
│   ├── theme/                   # MUI theme provider
│   └── types/
└── container.ts                 # Server composition root
public/images/workora/           # Local catalog and landing-page media
```

## Ownership and naming

- Follow the Bangmod Guesser feature structure. Use kebab-case filenames, named
  component exports, and PascalCase components, props types, and Zod schemas.
  Use descriptive method names such as `getSpaceById` in services and data access
  names such as `findById` in repositories. Name the HTTP implementation
  `<Feature>RepositoryImpl`.
- Keep each feature's types, schemas, constants, routes, and single store
  at its root. Put UI in `components/`, services, ports, repositories, errors,
  adapters, and factories in `server/`, and multiple feature hooks in `hooks/`.
  Create directories and factories when they have logic to own. Introduce a
  factory when mapping transport records into a different domain shape.
- Use the `@/` alias across features and layers. Use relative imports inside a
  feature. Put cross-feature primitives in `shared/` and business rules in the
  feature that owns them. Use `AppRoutes` for navigation and encoded route parameters.
- Define named props types for components with several inputs. Keep route files
  focused on data loading, Next.js metadata, URL handling, and composition.
  Extract independently meaningful UI sections to the feature that owns them.
  Keep Server Components by default and use `"use client"` for interactive boundaries.

## Data and validation

- Pages and Server Actions obtain dependencies from `src/container.ts`.
  The call order is route or action → service → repository port → HTTP
  repository → Workora Service. All runtime data comes from the HTTP repositories
  configured through `WORKORA_API_URL`. Service failures reach the error
  boundary or form error state.
- Repositories own HTTP paths, query serialization, and response parsing.
  Use the shared `WorkoraHttp` transport. Services own use-case rules and
  depend on ports. Keep server modules server-only. Read environment values
  through `shared/config/runtime.ts`.
- Repositories propagate transport errors. Service catch blocks call the
  feature's error handler, which converts known Workora HTTP errors into
  `AppError` with the HTTP status and API code. Routes and actions handle
  redirects and field messages. Factories map response fields.
- Put validation in named Zod schemas. Reuse the same ID schema in route
  lookups, search queries, and response shapes. Call `safeParse` when a
  malformed public ID should lead to a 404 or invalid form input should be
  shown to the user. Validate remote JSON before using it.
- Treat availability dates as calendar dates in `Asia/Bangkok`. Use explicit
  bounds, capacity, and price units in search. Workora Service is authoritative
  for prices and booking state. A displayed slot does not reserve it.
- Keep secrets server-side and avoid logging form bodies or personal data.
  Validate input on the server even when HTML inputs have constraints.
  Handle missing, empty, pending, and failed states at the relevant boundary.
- Workora Service verifies credentials and Google identity, owns account linking,
  issues and revokes sessions, and enforces abuse limits. The portal stores the
  opaque Workora session in an HttpOnly cookie and uses the service to resolve
  the user. Keep OAuth transactions short-lived and bound to the initiating
  browser. Never pass passwords or provider tokens to client components.

## UI conventions

- Use `MainLayout` and `ContentContainer` for the public shell and content
  width. Use shared `Button`, `Input`, `Select`, and headings
  before introducing feature-specific controls.
- Maintain the MUI palette and component defaults in `shared/theme`.
  Load Kanit from the bundled files through `next/font/local` and use the
  shared font token in both Tailwind and MUI.
  Keep the Tailwind semantic color aliases, cascade layer ordering, and base
  rules in `app/globals.css`. Use semantic tokens for brand, accent, canvas,
  surface, text, borders, and states.
- Use accessible labels, landmarks, visible focus, logical headings, and Thai
  copy. Use links for navigation and buttons for actions. Check mobile layouts,
  keyboard use, form errors, and empty content.
- Store owned imagery in `public/` and provide meaningful alt text. Use
  `next/image` with explicit sizing. Use `MediaImage` for catalog images
  supplied by the API.

## Verification

- Read the affected code and nearby feature conventions before making changes.
  Check the relevant guides in `node_modules/next/dist/docs/` for version-specific
  Next.js APIs.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` for source
  changes. Exercise affected routes and interactions at the relevant breakpoint.
- Add coverage when a change introduces business rules or crosses the HTTP
  boundary. Organize durable tests under `tests/unit`, `tests/components`,
  `tests/integration`, or `e2e` as appropriate. Use an isolated Workora Service
  database or a controlled HTTP service in automated checks.
- Report what changed, commands that actually ran, and any verification limits.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
