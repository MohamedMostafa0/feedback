# Database Design

PostgreSQL is the system of record. TypeORM is the access layer. Primary keys are UUIDs. Tenant roots such as `Branch` carry `organizationId`. Child location rows belong through their parent, so a place stores `branchId` and optional `parentPlaceId` and reaches the organization through that branch. Schema changes go through migrations. `synchronize` stays off. The API process never runs migrations on startup.

## Migrations

Create and apply migrations with the TypeORM CLI:

```bash
pnpm migrate:generate CreateOrganization
pnpm migrate:apply
pnpm migrate:show
pnpm migrate:revert
```

`migrate:generate` compares the TypeORM entities with the current database and writes the migration file. Review the generated SQL, then apply it. `migrate:create` is only for an empty custom migration, such as seed data that generate cannot insert.

Local apply builds the API, then runs pending migrations. Production uses the already built image and runs `migration:run` only.

Media files are stored outside PostgreSQL. The database keeps metadata and object keys only.

## Tenant and access

- `Organization`: customer workspace with `id`, `name`, unique `portalSlug`, `createdAt`, and `updatedAt`
- `User`: belongs to one organization, except platform Super Admin
- `Role`, `Permission`, `RolePermission`, `UserRole`
- `UserBranchAccess`: optional branch scope
- `Session`, `RefreshToken`: hashed refresh tokens, revocation

The API never trusts a client-supplied organization id by itself.

## Location model

```mermaid
erDiagram
  Organization ||--o{ Branch : has
  Organization ||--o{ PlaceType : customTypes
  Branch ||--o{ Place : has
  PlaceType ||--o{ Place : classifies
  Place ||--o{ Place : parentOf
  Branch ||--o{ ParkingFacility : has
```

Core location tables:

- `Branch`
- `PlaceType`, `Place`
- `ParkingFacility` and later parking levels, rows, and spots

Rules:

- A branch belongs to one organization
- A place belongs to one branch
- A place may optionally have a parent place in the same branch
- System place types belong to the product, not to one organization. They are seeded once by migration, starting with `floor` and `office`
- System place types have a stable `code` so the UI can translate them
- A customer can add custom place types such as Court, Toilet, or Guest area. Custom types belong to that organization and are shown as entered
- A place may use a system type, or a custom type from its own organization
- A customer is never required to create a floor or an office
- Dedicated and LAN installs receive system place types from migrations, not from manual re-entry

Parking stays a specialized model. It needs numbered spots, labels, rows or grids, optional interior levels, and nested places such as a payment office. Ticket and occupancy operations are out of scope. Parking tables come after the Place tree.

## Devices

- `Device`: platform `android` | `ios` | `windows`, capabilities, last seen, assignment
- `DeviceCredential`: hashed secret, revocation
- `DeviceEnrollmentToken`: single use, short TTL, bound to organization, branch, and optional location
- `DeviceGroup`, `DeviceGroupMember`
- `DeviceConfiguration`
- `DeviceHeartbeat`
- `DeviceConnectionEvent`
- `DeviceCommand`, `DeviceCommandAttempt`

After activation, a device must have `organizationId` and `branchId`. It is then assigned to the most specific valid location:

- place
- parking spot, row, level, or facility
- or the branch itself

## Feedback

- `FeedbackForm`
- `FeedbackQuestion`
- `FeedbackQuestionOption`
- `FeedbackSubmission`
- `FeedbackAnswer`

Answers are normalized rows, not an opaque JSON blob.

Each submission stores a location snapshot:

- `branchId`
- optional `placeId`
- optional parking facility, level, row, or spot ids

`clientSubmissionId` is unique per device so offline retries cannot create duplicates.

## Content and themes

- `MediaAsset`
- `Playlist`, `PlaylistItem`
- `ContentAssignment`, `ContentSchedule`
- `Theme`, `ThemeAssignment`

Assignments can target a device, branch, or other supported location.

Device preview stores the latest reported content state and the latest screenshot object key, with capture time.

## Audit

`AuditLog` records security-sensitive and administrative actions: login, permission changes, device enrollment, command issue, content publish, and location changes.

## Indexing baseline

- an index that starts with `organizationId` on tenant root tables
- an index that starts with the parent id on child location tables, such as `branchId` on places
- `(deviceId, createdAt)` on heartbeat, command, and submission tables
- unique `(deviceId, clientSubmissionId)` on feedback submissions
- unique active enrollment token hash

## Integrity rules

- Soft-delete only where recovery matters, such as devices and locations
- Device secrets are stored hashed
- Feedback history keeps the location snapshot even if the device later moves
- Commands are capability-checked against the target device
