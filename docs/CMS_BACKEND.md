# Tanauan Headless CMS & Citizen Submissions Backend

This backend replaces hardcoded office/page data with a **Structured Content + Typed Dynamic Zones (SDUI)** Headless CMS built on **Cloud Firestore + Firebase Auth + Supabase Storage** (SvelteKit 2).

All backend code is isolated under non-frontend paths so office pages under `src/lib/offices/**` and `src/routes/(app)/Departments/**` can continue being updated without merge conflicts.

## 1. Governance & Roles (Firebase Auth Custom Claims)

| Role | Scope | Permissions |
|---|---|---|
| `office_editor` | One assigned `officeId` | Edit draft office metadata, edit data of any block (including locked core widgets), add/reorder/delete unlocked `core.*` sections, manage draft `services`/`staff`/`posts`, **submit for review** (`draft` → `pending_review`). Cannot delete/unlock `locked` blocks, edit other offices, or publish. |
| `information_officer` | Assigned `assignedOfficeIds[]` (default `['*']`) | Review pending queue across offices/pages/posts, **approve & publish** (`pending_review` → `published`), **reject with review note** (`pending_review` → `rejected`), **rollback** revisions, edit drafts. |
| `super_admin` | Global | Full access including block locking/unlocking, global pages, role claims sync, and deletion. |

Assign roles via `POST /api/admin/cms/users/claims` (`super_admin` only). Claims are read straight from the session cookie (**0 extra Firestore reads per request**). When claims are absent during rollout, `requireCmsAuth` falls back to `admin_users/{uid}` and then legacy `users`.

## 2. Firestore Data Model

- **Write-side (authoring & Single Source of Truth):**
  - `offices/{officeId}` + subcollections `blocks/{blockId}` and `revisions/{revId}`
  - `services/{serviceId}` (canonical source feeding both office pages and Citizen's Charter)
  - `staff/{staffId}` (public directory personnel, decoupled from auth accounts)
  - `media_assets/{assetId}` (Supabase Storage metadata + `referencedBy[]` ref-counting)
  - `pages/{pageId}` + subcollections `blocks/{blockId}` and `revisions/{revId}`
  - `posts/{postId}` (paginated news/announcements stream)
  - `admin_users/{uid}`, `audit_logs/{logId}`, `navigation/{navId}`, `site_settings/{id}`
- **Read-side (materialized Content Store — 1 read per page):**
  - `published_offices/{officeId}` (pre-joined office + published blocks + services + staff + `book` projection)
  - `published_pages/{slug__key}`
  - `published_charter/{charterSlug}` + `published_charter/_index`
- **Citizen submissions:**
  - `citizen_surveys/{id}` (ARTA Citizen Satisfaction Survey)
  - `licensing_requests/{id}` (replaces the previous local `fs.writeFile` stub)

## 3. Environment Variables

- `PRIVATE_FIREBASE_SERVICE_ACCOUNT` — Firebase Admin service account JSON (raw or base64).
- `SUPABASE_URL` / `VITE_SUPABASE_URL` — Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY` — **Server-only** key for signed upload URLs and orphan deletion.
- `CMS_PREVIEW_SECRET` — HMAC secret for 30-minute draft preview tokens (required in production).
- `CLOUDFLARE_ZONE_ID` & `CLOUDFLARE_API_TOKEN` *(optional)* — enables automatic `Cache-Tag` purge on publish.

## 4. API Reference

### Public (Read-Only, Edge-Cached)
- `GET /api/cms/registry` — block catalog & canonical office IDs.
- `GET /api/cms/offices` — summaries of published offices.
- `GET /api/cms/offices/[slug]` — materialized office snapshot (`404` when unpublished so routes fall back to static `content.js`). Supports `?preview=<token>`.
- `GET /api/cms/pages/[...slug]` — materialized non-office page snapshot. Supports `?preview=<token>`.
- `GET /api/cms/charter` & `GET /api/cms/charter/[slug]` — materialized Citizen's Charter.
- `GET /api/cms/posts?officeId=&type=&limit=&cursor=` — cursor-paginated published posts.
- `POST /api/cms/submissions/survey` — public survey submission.
- `POST /api/licensing/requests` & `GET /api/licensing/schedules?date=YYYY-MM-DD` — Firestore-backed licensing requests & counts.

### Admin (Authenticated via `session` cookie + RBAC)
- `GET / POST /api/admin/cms/offices`
- `GET / PUT /api/admin/cms/offices/[officeId]`
- `POST / PUT / PATCH / DELETE /api/admin/cms/offices/[officeId]/blocks`
- `POST /api/admin/cms/offices/[officeId]/workflow` (`action: 'submit' | 'publish' | 'reject' | 'rollback' | 'preview_token'`)
- `GET / POST / PUT / DELETE /api/admin/cms/services`
- `GET / POST / PUT / DELETE /api/admin/cms/staff`
- `GET / POST /api/admin/cms/pages`, `GET / PUT / DELETE /api/admin/cms/pages/[pageId]`, `blocks`, `workflow`
- `GET / POST / DELETE /api/admin/cms/media` (`action: 'sign_upload' | 'register'`)
- `GET /api/admin/cms/review-queue`
- `GET / PATCH /api/admin/cms/submissions`
- `GET / POST /api/admin/cms/users/claims`
- `GET /api/admin/cms/audit`

## 5. Seed & Verification Commands

```bash
# Validate all 37 canonical offices & 25 content.js files against Zod (no credentials needed)
node scripts/seed-cms.mjs --dry-run

# Seed Firestore & publish initial revisions (loads .env directly in Node 24)
node --env-file=.env scripts/seed-cms.mjs --apply

# Run CMS unit & workflow tests
node --test tests/cms/*.test.mjs
```

## 6. Frontend Cutover Contract (When Each Office Settles)

When the frontend team finishes updating an office:
1. Fetch `/api/cms/offices/<officeId>` in `+layout.server.js` (or `+page.server.js`).
2. If it returns `200`, pass `snapshot.office`, `snapshot.book`, and `snapshot.blocks` into `Sister.svelte` (rendering `custom_sections` via a `blockType -> SvelteComponent` map).
3. If it returns `404`, fall back cleanly to the office's static `content.js` + `deptDefaults.js`.
4. Move inline `const` arrays inside `.svelte` widgets into optional props so published block data drives them directly.
