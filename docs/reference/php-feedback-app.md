# PHP feedback app reference

The existing PHP app in `/Users/mohamed/Downloads/feedback` is the product reference. The new system should cover the same work, with the NestJS, React, and MQTT architecture already chosen.

Do not copy PHP screens or endpoints one by one. Use this inventory so screens and APIs are taken from a working product, then apply the modifications below.

## Surfaces

| Surface | PHP today | New system |
| --- | --- | --- |
| Admin dashboard | `abma/` | `apps/web` |
| Kiosk / rating screen | `/` web kiosk | Android agent first, web kiosk later if needed |
| Live display board | `board/` | Dashboard live board, WebSocket for the dashboard only |
| Device API | `api/v1/?r=` | REST for enroll and sync, MQTT for heartbeat and commands |
| Licence issuer | not in the customer install | separate NestJS + React app later |

## Admin screens

Taken from the PHP menu.

| PHP screen | Purpose | New dashboard home |
| --- | --- | --- |
| Dashboard | KPIs: responses, CSAT, average score, negative follow-up, devices online | Overview |
| All responses | List, open, delete ratings | Feedback |
| Live board | Full-screen live results, shareable display links | Feedback / live board |
| Negative follow-up | Open negative ratings and close them with a note | Feedback |
| Reports | Charts and pivots | Reports |
| Report center | Preview and export PDF, PPTX, XLSX | Reports |
| Surveys | Create and edit forms, questions, thanks text | Feedback |
| Satisfaction scale | Faces, scores, colors, images | Feedback |
| Kiosk design | Colors, logo, layout of the rating screen | Content / design |
| Kiosk devices | Pair, assign, command, disable | Devices |
| Branches | Sites | Locations |
| Locations / zones | Places inside a branch | Locations |
| Users | Owner, manager, viewer, optional branch scope | Settings |
| System settings | Names, logo, mail, device options | Settings |
| Import old data | One-time legacy import | Later, if needed |
| Licence | Request code, activate, device limit | Settings |
| Activity log | Owner audit trail | Settings |
| Account | Current user profile | Settings |

Current React routes are only shells: Overview, Locations, Devices, Feedback, Content, Reports, Settings. Split them to match the PHP screens when each stage starts.

## Device endpoints

PHP device API, `api/v1`:

| Route | Purpose |
| --- | --- |
| `ping` | Server name and version |
| `whoami` | Device state by IP or token |
| `request` | Screen asks to join |
| `ip-pair` | Pair a known fixed IP |
| `pair` | Pair with a 6-digit code |
| `config` | Survey, design, location, kiosk settings |
| `responses` | Submit one rating or a batch, keyed by UUID |
| `heartbeat` | Last seen, battery, pending command |
| `wait` | Long poll for config or command changes |
| `ack` | Device confirms a command |

New system keeps enroll, pair, config, and response sync on REST. Heartbeat, presence, and commands move to MQTT. Dashboard live updates use WebSocket. A device does not use the dashboard WebSocket.

## Admin endpoints

PHP admin actions live under `abma/api/`:

- `dashboard`, `responses`, `live_board`, `reports`, `report_center`, `export`
- `surveys`, `reactions`, `design`
- `devices`, `lookups` for branches and zones
- `admins`, `settings`, `account`
- `license`, `migrate`

New API uses REST resources and the shared success or problem-details contract.

## Data the PHP app stores

- `settings`, `admins`, `login_attempts`, `activity_log`
- `branches`, `zones`
- `reactions`, `surveys`, `survey_reactions`, `questions`, `question_options`
- `devices`
- `responses`, `response_answers`, `alert_outbox`

A response stores a UUID, device, branch, zone, survey, reaction, score, sentiment, comment, language, duration, source, and follow-up state. Answers store option or text or number values.

## Licence behavior

The customer install verifies a signed licence offline.

- Trial: 14 days
- Grace: 7 days after expiry or server mismatch
- Warning: 30 days before expiry
- Checks: signature, server fingerprint, expiry, update window, device limit
- Owner sees a request code and QR, then pastes or scans the licence
- If locked, devices, live board, and rating submit stop; unsent ratings stay on the device

The issuer app is separate. It reads a request code and creates a licence for that server. The customer app only verifies.

## Modifications already decided

- Organization, then Branch, then Place tree, instead of a flat branch and zone pair
- System place types `floor` and `office`, plus custom types per organization
- PostgreSQL, TypeORM migrations, UUID ids
- Tenant isolation even for a single-customer install
- Android agent with offline queue
- MQTT for device control
- Shared `{ success, data }` and problem-details errors
- Licence stays, rebuilt with new keys in the new apps

## Build order

Follow the existing roadmap, and use this file for screen and endpoint names.

1. Finish locations: places under branches
2. Auth, users, roles
3. Devices: records, pair, assign to a place
4. Licence check on the customer API
5. Surveys, reactions, kiosk design
6. Response ingest, follow-up, live board
7. Reports and exports
8. Licence issuer app

Each step should add the matching dashboard screen from the table above, not a new invented page.
