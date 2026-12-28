# Velocity Setup Guide

Target: **Velocity API `4.4.1`**

1. Place `dist/Nexus-Velocity.jar` into your Velocity proxy `plugins/` folder.
2. Place `Nexus-Bridge.jar` in each backend Paper server's `plugins/BedWarsNexus/addons/` folder.
3. Configure matching `velocity.shared-secret` (at least 16 chars) via `NEXUS_BRIDGE_SECRET` in `network.yml` on both proxy and backends.
4. Standalone servers do NOT require Velocity or Redis.
