# System Overview

## Purpose

This platform manages distributed devices and collects customer feedback for one or more organizations. It is one product that can run as:

- Cloud SaaS with a workspace per customer
- A dedicated hosted server for one customer
- An on-premises server on the customer LAN

The same codebase and Docker images are used in all three modes. Customer projects are configured, not cloned.

## Current repository

The workspace is a Turborepo starter, not the product yet.

Present today:

- `apps/web`: React dashboard shell
- `apps/api`: NestJS skeleton with `GET /health` and TypeORM connected to PostgreSQL
- `@repo/ui`, `@repo/eslint-config`, `@repo/typescript-config`
- pnpm workspaces, Turborepo, TypeScript strict mode
- Architecture documents under `docs/`
- Local Docker Compose for PostgreSQL, Redis, EMQX, and MinIO

Not present yet:

- `apps/android`
- Shared `types`, `validation`, and `config` packages
- CI

Local infrastructure is available through `infra/docker/docker-compose.yml`.

## Target monorepo

```text
apps/web         React admin dashboard
apps/api         NestJS modular monolith
apps/android     Kotlin device agent
apps/ios         Later
apps/windows     Later
packages/ui
packages/types
packages/validation
packages/config
packages/eslint-config
packages/typescript-config
infra/docker
docs/
```

Device apps stay native. Shared behavior lives in API and MQTT contracts, not in a cross-platform UI kit.

## Runtime architecture

```mermaid
flowchart LR
  Dashboard[apps/web]
  Api[apps/api]
  Device[DeviceAgent]
  Pg[(PostgreSQL)]
  Redis[(Redis)]
  Emqx[EMQX]
  Store[ObjectStorage]

  Dashboard -->|HTTPS REST| Api
  Dashboard -->|WebSocket| Api
  Device -->|HTTPS REST| Api
  Device -->|MQTT TLS| Emqx
  Api --> Pg
  Api --> Redis
  Api --> Emqx
  Api --> Store
```

Channel split:

- REST: login, company setup, device registration, feedback sync, media access
- MQTT: device heartbeat, status, commands, configuration, events
- WebSocket: dashboard live updates only

A device never uses the dashboard WebSocket as its control channel.

## Media upload

Dashboard media uploads go directly to object storage. The file bytes do not pass through the API.

1. The dashboard asks the API for an upload URL
2. The API checks the user, tenant, file type, and size, then returns a short-lived presigned MinIO URL for one object key
3. The browser uploads the file to MinIO with that URL
4. MinIO notifies the API when the upload finishes
5. The API verifies the object in MinIO, then marks the media record ready

A webhook can be delayed or retried, so the API does not trust the notification alone.

## Storage providers

The first install can run MinIO as a container on the same server. Later, storage can move to a separate MinIO server or another S3-compatible provider.

The API uses dependency injection for file upload, object storage, and related storage work. Feature modules depend on a storage interface, not on MinIO directly. Changing the provider later means swapping the implementation and config, not rewriting dashboard or device flows.

## Applications

`apps/web` is a private admin tool. It is a React single-page app so dashboard screens, charts, and later mobile wrapping can share the same client code.

There are two admin surfaces:

- Platform operator console: create a customer workspace and open its portal
- Customer dashboard: configure locations, devices, content, feedback, and reports

`apps/api` is a modular monolith. Modules are added when their stage starts. External systems sit behind interfaces and dependency injection: database, Redis, MQTT, object storage, file upload, clock.

`apps/android` is the first device agent. iOS and Windows agents come later against the same identity, MQTT, and REST contracts.

## Company structure

Setup order in the dashboard:

1. Organization
2. Branches
3. Places, using system types and any custom types for that organization
4. Parking facilities, levels, spots, and labels
5. Users and permissions
6. Devices on the most specific location
7. Feedback forms
8. Charts

Floor and Office are system place types, seeded once by migration and translated by stable code. A customer can add Court, Toilet, Guest area, or any other custom place type without a code change. Custom types are shown as entered. A place may sit under another place or directly under the branch. Dedicated and LAN installs receive the system types from migrations.

## Tenant model

Tenant isolation exists from the beginning, even if a deployment has only one customer.

- Every customer is an organization/workspace
- Tenant roots carry `organizationId`; child location rows inherit tenant through their parent
- The API derives tenant from the authenticated principal
- Super Admin can create a workspace and portal
- Public signup and billing come later

## Deployment and CI/CD

Production runs with Docker Compose on a VPS or AWS EC2. EC2 is treated as a normal server.

CI/CD:

1. GitHub Actions tests the change
2. GitHub Actions builds API and Web images
3. Images are pushed to GHCR
4. The pipeline runs pending TypeORM migrations as a separate job against the target database
5. If migrations succeed, the server pulls the images and restarts Compose

The production server does not build the application. App containers do not run migrations on startup. If the migration job fails, the new images are not started.

## Related documents

- [Database design](database-design.md)
- [MQTT protocol](mqtt-protocol.md)
- [Device management](device-management.md)
- [Security](security.md)
- [Roadmap](../implementation/roadmap.md)
- [PHP feedback app reference](../reference/php-feedback-app.md)
