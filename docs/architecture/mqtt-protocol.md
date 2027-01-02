# MQTT Protocol

EMQX is the MQTT broker. MQTT is the live channel between device agents and the backend. REST remains the channel for durable writes such as registration and feedback persistence.

## Topics

A device may publish or subscribe only under its own prefix: `devices/{deviceId}/...`

| Topic                                | Direction         | QoS    | Notes                   |
| ------------------------------------ | ----------------- | ------ | ----------------------- |
| `devices/{deviceId}/heartbeat`       | device to backend | 0 or 1 | periodic presence       |
| `devices/{deviceId}/status`          | device to backend | 1      | retained                |
| `devices/{deviceId}/commands`        | backend to device | 1      | command delivery        |
| `devices/{deviceId}/command-results` | device to backend | 1      | execution result        |
| `devices/{deviceId}/configuration`   | backend to device | 1      | retained desired config |
| `devices/{deviceId}/events`          | device to backend | 1      | operational events      |

The backend service account may publish and subscribe across devices. Devices may not.

## Authentication and ACL

- MQTT over TLS outside local development
- Each device has its own credentials
- EMQX authenticates against the API over HTTP so PostgreSQL remains the source of truth
- ACL rules use the authenticated device identity, not a client-supplied topic prefix
- A revoked device cannot reconnect

Last Will on `status` records unexpected disconnects. Availability is decided by heartbeat and `lastSeenAt`, not by broker connect events alone.

## Message envelope

Every payload includes:

- `messageId`
- `deviceId`
- `sentAt`
- `type`
- `schemaVersion`

Command messages also include:

- `commandId`
- `commandType`
- `expiresAt`
- `payload`

The device rejects expired, unknown, or unsupported commands and reports the failure.

## Heartbeat and presence

The device publishes heartbeat on an interval suitable for kiosk networks. The backend stores `lastSeenAt`.

A device is offline when heartbeat is older than the configured threshold, even if the broker still shows a stale session.

## Command lifecycle

1. Admin sends a command through REST
2. API checks permission and device capability
3. API stores `Pending`
4. API publishes MQTT and stores `Published`
5. Device stores `Received`, then `Executing`
6. Device publishes the result
7. API stores `Succeeded` or `Failed`
8. A timeout job stores `Expired` if no terminal result arrives
9. Dashboard receives the status over WebSocket

Broker acceptance is not command success. Duplicate `commandId` values are ignored after the first terminal result.

Supported command types include:

- reboot
- refresh configuration
- change content or playlist
- show ads
- change theme
- sync now
- request screen preview
- enable or refresh kiosk lock, when the device supports it

Device status includes the current playlist, media item, and theme so the dashboard can show a content preview without a screenshot.

## Feedback is not an MQTT write

Feedback sync uses HTTPS. The device deletes a local submission only after the API confirms persistence. MQTT may notify the dashboard that new feedback arrived, but it is not the durability path.

## Reconnect

On reconnect the device:

- authenticates again
- restores subscriptions
- republishes retained-needed status
- pulls current configuration
- retries pending command results and unsynced feedback
