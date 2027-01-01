# Database Design

PostgreSQL is the system of record. TypeORM is the access layer. Primary keys are UUIDs. Tenant-owned tables carry `organizationId` and are indexed by it. Schema changes go through migrations. `synchronize` stays off.

Media files are stored outside PostgreSQL. The database keeps metadata and object keys only.

## Tenant and access

- `Organization`: customer workspace, `portalSlug`, deployment metadata
- `User`: belongs to one organization, except platform Super Admin
- `Role`, `Permission`, `RolePermission`, `UserRole`
- `UserBranchAccess`: optional branch scope
- `Session`, `RefreshToken`: hashed refresh tokens, revocation

The API never trusts a client-supplied organization id by itself.

## Location model

```mermaid
erDiagram
  Organization ||--o{ Branch : has
  Branch ||--o{ Floor : has
  Floor ||--o{ Office : has
  Branch ||--o{ ParkingFacility : has
  ParkingFacility ||--o{ ParkingLevel : has
  ParkingLevel ||--o{ ParkingZone : has
  Organization ||--o{ LocationPointType : defines
  Branch ||--o{ LocationPoint : has
  LocationPointType ||--o{ LocationPoint : classifies
  Floor ||--o{ LocationPoint : optional
```

Core location tables:

- `Branch`
- `Floor`
- `Office`
- `ParkingFacility`, `ParkingLevel`, `ParkingZone`
- `LocationPointType`, `LocationPoint`

Rules:

- A floor belongs to one branch
- An office belongs to one floor
- A parking facility belongs to one branch
- A location point belongs to one branch and may optionally belong to a floor in that branch
- Point types are created by the customer, for example toilet or reception

Parking stores operational details such as name, code, levels, zones, capacity, and status. Ticket and occupancy operations are out of scope.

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

- office
- floor
- parking zone, level, or facility
- location point
- or the branch itself

A device assigned to an office must use that office's floor. A device assigned to a location point is not also assigned to an office or parking slot.

## Feedback

- `FeedbackForm`
- `FeedbackQuestion`
- `FeedbackQuestionOption`
- `FeedbackSubmission`
- `FeedbackAnswer`

Answers are normalized rows, not an opaque JSON blob.

Each submission stores a location snapshot:

- `branchId`
- optional `floorId`, `officeId`
- optional `parkingFacilityId`, `parkingLevelId`, `parkingZoneId`
- optional `locationPointId`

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

- `(organizationId, id)` on tenant tables
- `(organizationId, branchId)` on location and device tables
- `(deviceId, createdAt)` on heartbeat, command, and submission tables
- unique `(deviceId, clientSubmissionId)` on feedback submissions
- unique active enrollment token hash

## Integrity rules

- Soft-delete only where recovery matters, such as devices and locations
- Device secrets are stored hashed
- Feedback history keeps the location snapshot even if the device later moves
- Commands are capability-checked against the target device
