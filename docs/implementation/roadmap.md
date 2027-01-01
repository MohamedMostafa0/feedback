# Implementation Roadmap

Work proceeds in reviewable slices. Each major stage ends with working behavior, then a pause for approval.

## Stage 0: Documents

- Engineering architecture documents

No product code in this stage.

## Stage 1: Foundation

Sliced further:

1. Starter cleanup: remove `apps/docs`, reset `apps/web`, slim unused UI stubs (done)
2. Docker Compose: PostgreSQL, Redis, EMQX, MinIO (done)
3. CI pipeline: lint, typecheck, test, later image build
4. NestJS API skeleton with `/health` (done), React dashboard shell (done), Android project skeleton

NestJS compiles with `tsc` while Nest CLI lacks TypeScript 7 support. The API uses TypeORM with PostgreSQL.

## Stage 2: Core backend

- Schema and migrations
- TypeORM connection to PostgreSQL (done)
- TypeORM CLI for create and apply; production migrations run in the pipeline, not on API startup
- User auth and sessions
- Tenant isolation
- Super Admin workspace creation
- Organization, branch, floor, office, parking, location points
- Users, roles, permissions
- Device records and registration

Company setup comes before analytics. Location data must be correct first.

## Stage 3: Device communication

- MQTT integration
- Device authentication to EMQX
- Heartbeats and presence
- Commands, including reboot
- Command result tracking
- Reconnect handling

## Stage 4: Android agent

- Enrollment against cloud or local server URL
- Secure credential storage
- MQTT client
- Telemetry, including current playlist, media item, and theme
- Screen preview capture when requested
- Local persistence
- Kiosk / Device Owner path
- Offline retry with WorkManager

## Stage 5: Feedback

- Forms and questions
- Device submission UI
- Offline storage and sync
- Location snapshot on each submission
- Dashboard review screens

## Stage 6: Content and themes

- Media upload and library: dashboard requests a presigned URL, uploads directly, storage notifies the API, API verifies the object before marking it ready
- Storage behind dependency injection so MinIO on the same server can later move to a separate storage server or another S3-compatible provider
- Playlists, ads, schedules
- Theme assignment
- Device download and local cache
- Remote content and theme commands
- Dashboard device preview: current content, and requested screen screenshots

## Stage 7: Analytics

Charts and reports by:

- date range
- branch, floor, office, parking
- location point and point type
- device
- form and question

## Stage 8: Production readiness

- VPS or EC2 deploy from GHCR images
- Dedicated-host and LAN install docs
- Backup and restore
- Security review
- Monitoring and health checks

## Later

- Public SaaS signup, plans, and billing
- iOS agent
- Windows agent

## Dependencies

- Stage 3 needs Stage 2 device identity
- Stage 4 needs Stage 2 registration and Stage 3 topics
- Stage 5 offline sync needs Stage 4 local storage and Stage 2 persistence
- Stage 7 needs Stage 2 locations and Stage 5 submissions
- iOS and Windows reuse Stage 2 identity and Stage 3 MQTT

## Risks

- Nest CLI vs TypeScript 7
- TypeORM migrations vs `synchronize`
- Android background limits on unmanaged devices
- Device Owner requires factory reset
- iOS and Windows kiosk lock require MDM or assigned access
- MQTT ACL mistakes
- Offline duplicate feedback
- Incomplete location setup producing misleading charts
- Media growth on a single VPS

## Approval gates

Do not start the next major stage until the current one is reviewed. Within a stage, keep each change small enough to review.
