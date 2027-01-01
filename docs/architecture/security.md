# Security

Security is part of the foundation. The first implementation must include tenant isolation, separate user and device identity, and secret handling.

## Transport

- HTTPS for dashboard and REST APIs
- MQTT over TLS outside local development
- No production secrets in the repository
- Environment variables and CI secrets for runtime credentials

On a customer LAN, TLS is still required when the server is reachable beyond a trusted local segment. Local development may use a documented non-TLS profile.

## User authentication

- Argon2id password hashing
- Short-lived access tokens
- Refresh token rotation
- Refresh tokens stored hashed
- Logout revokes the session family
- Expired or revoked sessions cannot call APIs

Roles:

- Super Admin
- Organization Admin
- Branch Manager
- Operator
- Viewer

Permissions are key-based so custom roles can be added later. Branch-scoped roles use `UserBranchAccess`.

## Device authentication

Device credentials are separate from user credentials.

- Enrollment tokens are single use and short-lived
- Device secrets are shown once, then stored hashed
- Devices keep secrets in Keystore, Keychain, or the Windows equivalent
- A compromised device can be revoked without affecting users
- Device secrets never appear in dashboard list APIs or frontend code

## Tenant isolation

- Tenant roots carry `organizationId`; child location rows inherit tenant through their parent
- Queries are scoped by the authenticated principal
- Client-supplied organization ids are validated against membership
- Super Admin actions that cross tenants are explicit and audited
- MQTT ACLs prevent a device from reading or writing another device's topics

Dedicated and LAN installs still use the tenant model, usually with one organization.

## Authorization

Every mutating API checks:

- authenticated principal
- organization membership
- permission key
- branch scope when applicable
- device capability for remote commands

Feedback, media, and reports follow the same tenant and branch rules.

## Input, files, and rate limits

- DTO validation on every write API
- Pagination on list APIs
- Upload type and size limits
- Signed or short-lived media URLs
- Presigned upload URLs scoped to one object key, tenant, content type, and expiry
- Upload-complete webhooks are verified against the stored MinIO object before a file is marked ready
- Device screenshots follow the same tenant and branch rules as other media
- Rate limits on login, enrollment, and public-facing endpoints

## Audit and secrets

Audit logs cover login, permission changes, enrollment, revocation, command issue, and content publish.

Do not hardcode:

- database passwords
- JWT secrets
- MQTT credentials
- object storage keys
- GHCR tokens

## MQTT security

- Unique device credentials
- Topic ACL bound to device identity
- HTTP auth against the API
- TLS in non-local environments
- No shared fleet password

## Out of scope for the first security baseline

- Public self-service signup
- Payment data
- End-customer accounts on kiosk devices

Kiosk feedback remains anonymous.
