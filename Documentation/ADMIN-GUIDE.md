# Admin Guide

## Core Commands
- `/nexus status` — Lifecycle state, arenas, matches, add-ons, storage engine.
- `/nexus admin` — Opens the permission-validated Admin GUI.
- `/nexus arena <create|delete|clone|reset|inspect|list|enable|disable>`
- `/nexus match <start|stop|simulate|spectate>`
- `/nexus player <stats|inspect|history> <uuid>`
- `/nexus addons [enable|disable|reload <id>]`
- `/nexus backup` — Creates a consistent SQLite `VACUUM INTO` or MySQL JSON logical backup.
- `/nexus performance` — Shows TPS, MSPT, and JVM heap usage.
- `/nexus reload` — Reloads all 14 YAML configs and language bundles safely.

## Permissions
Assign granular nodes (`nexus.admin`, `nexus.setup`, `nexus.arena.create`, `nexus.arena.delete`, `nexus.arena.reset`, `nexus.arena.edit`, `nexus.match.start`, `nexus.match.stop`, `nexus.player.inspect`, `nexus.ranked.admin`, `nexus.tournament.admin`, `nexus.addon.manage`, `nexus.backup`, `nexus.restore`, `nexus.diagnostics`, `nexus.web.manage`) using LuckPerms or your permission plugin. Never rely solely on OP.
