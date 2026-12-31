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

- `apps/web` and `apps/docs`: Next.js starters
- `@repo/ui`, `@repo/eslint-config`, `@repo/typescript-config`
- pnpm workspaces, Turborepo, TypeScript strict mode

Not present yet:

- `apps/api`, `apps/android`
- Shared `types`, `validation`, and `config` packages
- PostgreSQL, Redis, EMQX, Docker, CI

After these architecture documents are approved, the first implementation slice is starter cleanup: remove `apps/docs`, reset `apps/web`, and slim unused UI stubs.

## Target monorepo

```text
apps/web         Next.js admin dashboard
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

## Applications

`apps/web` is a private admin tool. It uses Next.js App Router with hybrid rendering:

- Server: session check, route protection, first page load
- Client: tables, filters, forms, charts, WebSocket updates

There are two admin surfaces:

- Platform operator console: create a customer workspace and open its portal
- Customer dashboard: configure locations, devices, content, feedback, and reports

`apps/api` is a modular monolith. Modules are added when their stage starts. External systems sit behind interfaces: database, Redis, MQTT, object storage, clock.

`apps/android` is the first device agent. iOS and Windows agents come later against the same identity, MQTT, and REST contracts.

## Company structure

Setup order in the dashboard:

1. Organization
2. Branches
3. Floors
4. Offices
5. Parking facilities, levels, zones, capacity
6. Location point types and points
7. Users and permissions
8. Devices on the most specific location
9. Feedback forms
10. Charts

Location points are tenant-defined. A customer can add toilets, reception, or any other place without a code change.

## Tenant model

Tenant isolation exists from the beginning, even if a deployment has only one customer.

- Every customer is an organization/workspace
- Tenant-owned rows carry `organizationId`
- The API derives tenant from the authenticated principal
- Super Admin can create a workspace and portal
- Public signup and billing come later

## Deployment and CI/CD

Production runs with Docker Compose on a VPS or AWS EC2. EC2 is treated as a normal server.

CI/CD:

1. GitHub Actions tests the change
2. GitHub Actions builds API and Web images
3. Images are pushed to GHCR
4. The server pulls the images and restarts Compose

The production server does not build the application.

## Related documents

- [Database design](database-design.md)
- [MQTT protocol](mqtt-protocol.md)
- [Device management](device-management.md)
- [Security](security.md)
- [Roadmap](../implementation/roadmap.md)
