# Device Management

## Scope

The platform manages dedicated or kiosk-style devices. Android is implemented first. iOS and Windows are supported by the data model, MQTT topics, and dashboard, with native agents later.

A normal app cannot stop a user from closing it or opening another app. True kiosk lock is an operating-system management feature.

## Enrollment

A device is not hardcoded to one cloud address. Setup uses a screen or QR containing:

- API server URL
- MQTT URL
- organization/workspace code
- single-use enrollment token

The same agent can connect to SaaS, a dedicated hosted server, or a customer LAN server.

Enrollment flow:

1. Admin creates the device record and assigns the most specific location
2. Admin generates an enrollment token bound to organization, branch, and optional location
3. Technician installs the agent and enters or scans the setup payload
4. Device registers over HTTPS
5. API returns `deviceId` and a secret once
6. Device stores the secret in the OS secure store
7. Device authenticates to MQTT and starts heartbeat

If the customer server is on the LAN, devices can operate without public internet as long as they can reach that server.

## Device identity and telemetry

Each device has its own identity. User login and device login are separate.

Reported telemetry:

- device id
- platform and model
- OS version
- app version
- battery level when available
- network status
- last heartbeat
- app health

The platform does not collect unnecessary personal information.

## Capabilities

Each device reports what it can actually do, for example:

- kiosk lock
- reboot
- content playback
- theme change
- screen preview, when the device can capture its kiosk screen

The API rejects commands the device cannot perform.

## Device preview

The dashboard can show what each device is displaying now.

- Content preview: the device reports the current playlist, media item, and theme with status
- Screen preview: an authorized user can request a screenshot of the kiosk screen
- The device uploads the screenshot through the storage interface
- The dashboard shows the latest preview and capture time

Content preview is the default. Screen preview is requested when the admin needs the actual screen.

## Android first

Production kiosk mode uses Android Enterprise Device Owner and lock task mode.

Requirements:

- Device Owner can be set only on a new device or after factory reset
- The agent allowlists itself, and any other approved packages, for lock task
- Development builds may run unmanaged, with documented limits and no fake system privileges

Background MQTT on unmanaged Android is restricted by the OS. Managed kiosk devices are the supported always-on path. WorkManager handles persistent retries for feedback sync and other durable work.

## iOS and Windows later

- iOS kiosk lock requires a supervised device and MDM Single App Mode
- Windows kiosk lock requires Assigned Access or Shell Launcher
- Early iOS or Windows agents may run as managed apps before full kiosk lock

## Remote control

From the dashboard, an authorized user can:

- reboot
- refresh configuration
- change content or playlist
- show ads
- change theme
- request sync
- request screen preview

Command success is recorded only after the device reports the result.

## Offline reliability

The Android agent must:

- reconnect automatically
- restore MQTT subscriptions
- persist pending feedback and command results
- survive process restart
- recover after reboot where the OS allows it

Local feedback is deleted only after the backend confirms persistence.

## Location assignment

A device always belongs to one branch, then to the most specific location:

- place, including fixed types such as floor or office and custom types such as court or toilet
- parking location
- or the branch itself

If the device later moves, old feedback keeps the original location snapshot.
